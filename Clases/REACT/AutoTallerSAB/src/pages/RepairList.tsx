import { useContext } from 'react';
import { RepairContext } from '../context/RepairContext';
import { useRepairDashboard } from '../hooks/useRepairDashboard';
import { Link, useNavigate } from 'react-router';
import type { RepairStatus } from '../types/Repair';

const RepairList = () => {
	const { deleteRepair, updateRepair } = useContext(RepairContext);
	const navigate = useNavigate();

	// Hook personalizado para filtros y estadísticas
	const {
		enrichedRepairs,
		stats,
		search,
		setSearch,
		statusFilter,
		setStatusFilter,
	} = useRepairDashboard();

	// Avanzar el estado de una reparación
	const handleAdvanceStatus = (repair: (typeof enrichedRepairs)[number]) => {
		let nextStatus: RepairStatus;

		if (repair.status === 'PENDING') {
			nextStatus = 'IN_PROGRESS';
		} else if (repair.status === 'IN_PROGRESS') {
			nextStatus = 'COMPLETED';
		} else {
			return;
		}

		updateRepair({
			id: repair.id,
			vehicleId: repair.vehicleId,
			description: repair.description,
			cost: repair.cost,
			status: nextStatus,
		});
	};

	// Eliminar reparación con confirmación
	const handleDelete = (id: number) => {
		const ok = window.confirm(
			'¿Estás seguro de que quieres borrar esta reparación?',
		);

		if (ok) {
			deleteRepair(id);
		}
	};

	return (
		<div>
			<h2>Reparaciones</h2>

			{/* Estadísticas */}
			<div className="row mb-3">
				<div className="col-md-4 mb-2">
					<div className="card">
						<div className="card-body text-center">
							<h5>Ingresos completados</h5>
							<h3>{stats.totalRevenue.toFixed(2)} €</h3>
						</div>
					</div>
				</div>

				<div className="col-md-4 mb-2">
					<div className="card">
						<div className="card-body text-center">
							<h5>Reparaciones activas</h5>
							<h3>{stats.activeCount}</h3>
						</div>
					</div>
				</div>

				<div className="col-md-4 mb-2">
					<div className="card">
						<div className="card-body text-center">
							<h5>Reparaciones completadas</h5>
							<h3>{stats.completedCount}</h3>
						</div>
					</div>
				</div>
			</div>

			{/* Buscador y filtros */}
			<div className="d-flex gap-2 mb-3">
				<input
					type="text"
					className="form-control"
					placeholder="Buscar por avería o matrícula..."
					value={search}
					onChange={(e) => setSearch(e.target.value)}
				/>

				<select
					className="form-select"
					value={statusFilter}
					onChange={(e) =>
						setStatusFilter(e.target.value as 'ALL' | RepairStatus)
					}
				>
					<option value="ALL">Todos los estados</option>
					<option value="PENDING">Pendiente</option>
					<option value="IN_PROGRESS">En progreso</option>
					<option value="COMPLETED">Completada</option>
				</select>

				<button
					className="btn btn-primary text-nowrap"
					onClick={() => navigate('/repairs/new')}
				>
					Nueva reparación
				</button>
			</div>

			{/* Listado de reparaciones */}
			<ul className="list-group">
				{enrichedRepairs.map((r) => (
					<li
						key={r.id}
						className="list-group-item d-flex justify-content-between align-items-center"
					>
						<div>
							<strong>{r.description}</strong>
							<br />

							<small className="text-muted">Vehículo: {r.vehicleLabel}</small>

							<br />

							<span>Coste: {r.cost.toFixed(2)} €</span>

							<br />

							<span
								className={`badge ${
									r.status === 'COMPLETED'
										? 'bg-success'
										: r.status === 'IN_PROGRESS'
											? 'bg-warning text-dark'
											: 'bg-secondary'
								}`}
							>
								{r.status === 'PENDING'
									? 'Pendiente'
									: r.status === 'IN_PROGRESS'
										? 'En progreso'
										: 'Completada'}
							</span>
						</div>

						<div className="d-flex gap-2">
							{/* Avanzar estado sin entrar a editar */}
							{r.status !== 'COMPLETED' && (
								<button
									className="btn btn-sm btn-info"
									onClick={() => handleAdvanceStatus(r)}
								>
									Avanzar estado
								</button>
							)}

							<Link
								className="btn btn-sm btn-warning"
								to={`/repairs/${r.id}/edit`}
							>
								Editar
							</Link>

							<button
								className="btn btn-sm btn-danger"
								onClick={() => {
									if (r.id !== undefined) {
										handleDelete(r.id);
									}
								}}
							>
								Eliminar
							</button>
						</div>
					</li>
				))}
			</ul>

			{/* Mensaje cuando no hay resultados */}
			{enrichedRepairs.length === 0 && (
				<p className="text-muted mt-3">No se encontraron reparaciones.</p>
			)}
		</div>
	);
};

export default RepairList;
