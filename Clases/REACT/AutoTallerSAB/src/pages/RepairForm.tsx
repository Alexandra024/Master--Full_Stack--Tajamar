import { useContext, useState, type SubmitEvent } from 'react';
import { RepairContext } from '../context/RepairContext';
import { VehicleContext } from '../context/VehicleContext';
import { useNavigate, useParams } from 'react-router';
import type { RepairStatus } from '../types/Repair';

const RepairForm = () => {
	const { repairs, addRepair, updateRepair } = useContext(RepairContext);

	const { vehicles } = useContext(VehicleContext);

	const { id } = useParams();
	const navigate = useNavigate();

	const repairToEdit = repairs.find((r) => r.id === Number(id));

	const [vehicleId, setVehicleId] = useState(repairToEdit?.vehicleId || 0);

	const [description, setDescription] = useState(
		repairToEdit?.description || '',
	);

	const [cost, setCost] = useState(
		repairToEdit ? String(repairToEdit.cost) : '',
	);

	// En modo creación, el estado inicial es PENDING
	const [status, setStatus] = useState<RepairStatus>(
		repairToEdit?.status || 'PENDING',
	);

	// Estado para mostrar errores de validación
	const [error, setError] = useState('');

	const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();

		const numericCost = Number(cost);

		// Validar que se haya seleccionado un vehículo existente
		// En edición se permite conservar un vehículo eliminado del historial
		const validVehicle =
			vehicles.some((v) => v.id === vehicleId) ||
			(id !== undefined && repairToEdit?.vehicleId === vehicleId);

		if (vehicleId === 0 || !validVehicle) {
			setError('Debes seleccionar un vehículo válido');
			return;
		}

		// Validar que el coste sea mayor que cero
		if (!cost.trim() || !Number.isFinite(numericCost) || numericCost <= 0) {
			setError('El coste debe ser mayor que 0');
			return;
		}

		setError('');

		if (id) {
			updateRepair({
				id: Number(id),
				vehicleId,
				description,
				cost: numericCost,
				status,
			});
		} else {
			addRepair({
				vehicleId,
				description,
				cost: numericCost,
				status,
			});
		}

		navigate('/repairs');
	};

	return (
		<form onSubmit={handleSubmit}>
			<h2>{id ? 'Editar reparación' : 'Nueva reparación'}</h2>

			{/* Mensaje de error */}
			{error && <p className="text-danger">{error}</p>}

			{/* Selector dinámico de vehículos */}
			<select
				className="form-select mb-2"
				value={vehicleId}
				onChange={(e) => setVehicleId(Number(e.target.value))}
			>
				<option value={0}>Selecciona un vehículo</option>

				{/* Mantener visible el vehículo original si fue eliminado */}
				{repairToEdit &&
					!vehicles.some((v) => v.id === repairToEdit.vehicleId) && (
						<option value={repairToEdit.vehicleId}>
							Vehículo eliminado (ID: {repairToEdit.vehicleId})
						</option>
					)}

				{vehicles.map((v) => (
					<option key={v.id} value={v.id}>
						{v.plate} - {v.model}
					</option>
				))}
			</select>

			{/* Descripción de la reparación */}
			<input
				className="form-control mb-2"
				placeholder="Descripción de la avería"
				value={description}
				onChange={(e) => setDescription(e.target.value)}
			/>

			{/* Coste de la reparación */}
			<input
				className="form-control mb-2"
				type="number"
				min="0.01"
				step="0.01"
				placeholder="Coste (€)"
				value={cost}
				onChange={(e) => setCost(e.target.value)}
			/>

			{/* Selector de estado */}
			<select
				className="form-select mb-3"
				value={status}
				onChange={(e) => setStatus(e.target.value as RepairStatus)}
			>
				<option value="PENDING">Pendiente</option>
				<option value="IN_PROGRESS">En progreso</option>
				<option value="COMPLETED">Completada</option>
			</select>

			<div className="d-flex gap-2">
				<button type="submit" className="btn btn-success">
					Guardar
				</button>

				<button
					type="button"
					className="btn btn-secondary"
					onClick={() => navigate('/repairs')}
				>
					Cancelar
				</button>
			</div>
		</form>
	);
};

export default RepairForm;
