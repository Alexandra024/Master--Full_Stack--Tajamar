import { Link, useNavigate } from 'react-router';
import { useContext, useState } from 'react';
import { VehicleContext } from '../context/VehicleContext';
import { RepairContext } from '../context/RepairContext';
import VehiclePagination from '../components/VehiclePagination';

const VehicleList = () => {
	const { vehicles, deleteVehicle } = useContext(VehicleContext);
	const { repairs } = useContext(RepairContext);
	const navigate = useNavigate();

	// Filtro de vehículos por matrícula o modelo
	const [filter, setFilter] = useState('');

	const filteredVehicles = vehicles.filter(
		(v) =>
			v.plate.toLowerCase().includes(filter.toLowerCase()) ||
			v.model.toLowerCase().includes(filter.toLowerCase()),
	);

	// Paginación
	const [currentPage, setCurrentPage] = useState(1);
	const vehiclesPerPage = 3;

	const totalPages = Math.ceil(filteredVehicles.length / vehiclesPerPage);
	const page = Math.min(currentPage, Math.max(totalPages, 1));

	const firstVehicle = (page - 1) * vehiclesPerPage;

	const paginatedVehicles = filteredVehicles.slice(
		firstVehicle,
		firstVehicle + vehiclesPerPage,
	);

	const handleFilterChange = (value: string) => {
		setFilter(value);
		setCurrentPage(1);
	};

	// Comprobar reparaciones activas antes de eliminar
	const handleDelete = (id: number) => {
		const hasActiveRepairs = repairs.some(
			(r) =>
				r.vehicleId === id &&
				(r.status === 'PENDING' || r.status === 'IN_PROGRESS'),
		);

		if (hasActiveRepairs) {
			alert('No se puede eliminar un vehículo con reparaciones activas');
			return;
		}

		const ok = window.confirm(
			'¿Estás seguro de que quieres borrar este vehículo?',
		);

		if (ok) {
			deleteVehicle(id);
		}
	};

	return (
		<div>
			<h2>Vehículos</h2>

			<div className="mb-2 d-flex">
				<input
					type="text"
					className="form-control me-2"
					placeholder="Buscar por matrícula o modelo..."
					value={filter}
					onChange={(e) => handleFilterChange(e.target.value)}
				/>

				<button
					className="btn btn-primary text-nowrap"
					onClick={() => navigate('/vehicles/new')}
				>
					Añadir vehículo
				</button>
			</div>

			<ul className="list-group">
				{paginatedVehicles.map((v) => (
					<li
						key={v.id}
						className="list-group-item d-flex justify-content-between align-items-center"
					>
						<div>
							<strong>{v.plate}</strong> - {v.model}
							<br />
							<small className="text-muted">Propietario: {v.ownerName}</small>
						</div>

						<div>
							<Link
								className="btn btn-sm btn-warning me-2"
								to={`/vehicles/${v.id}/edit`}
							>
								Editar
							</Link>

							<button
								className="btn btn-sm btn-danger"
								onClick={() => {
									if (v.id !== undefined) {
										handleDelete(v.id);
									}
								}}
							>
								Eliminar
							</button>
						</div>
					</li>
				))}
			</ul>

			{/* Componente de paginación */}
			{filteredVehicles.length > 0 && (
				<VehiclePagination
					page={page}
					totalPages={totalPages}
					setCurrentPage={setCurrentPage}
				/>
			)}
		</div>
	);
};

export default VehicleList;
