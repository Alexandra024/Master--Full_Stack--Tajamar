import { useContext, useState } from 'react';
import type { FormEvent } from 'react';
import { VehicleContext } from '../context/VehicleContext';
import { useNavigate, useParams } from 'react-router';

const VehicleForm = () => {
	const { vehicles, addVehicle, updateVehicle } = useContext(VehicleContext);

	const { id } = useParams();
	const navigate = useNavigate();

	const vehicleToEdit = vehicles.find((v) => v.id === Number(id));

	const [plate, setPlate] = useState(vehicleToEdit?.plate || '');
	const [model, setModel] = useState(vehicleToEdit?.model || '');
	const [ownerName, setOwnerName] = useState(vehicleToEdit?.ownerName || '');

	// Estado para mostrar errores de validación
	const [error, setError] = useState('');

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		// Validar matrícula y modelo
		if (!plate.trim() || !model.trim()) {
			setError('La matrícula y el modelo son obligatorios');
			return;
		}

		// Normalizar matrícula antes de guardar
		const normalizedPlate = plate.toUpperCase().trim();

		if (id) {
			updateVehicle({
				id: Number(id),
				plate: normalizedPlate,
				model,
				ownerName,
			});
		} else {
			addVehicle({
				plate: normalizedPlate,
				model,
				ownerName,
			});
		}

		navigate('/vehicles');
	};

	return (
		<form onSubmit={handleSubmit}>
			<h2>{id ? 'Editar vehículo' : 'Nuevo vehículo'}</h2>

			{/* Mensaje de error */}
			{error && <p className="text-danger">{error}</p>}

			<input
				className="form-control mb-2"
				placeholder="Matrícula"
				value={plate}
				onChange={(e) => setPlate(e.target.value)}
			/>

			<input
				className="form-control mb-2"
				placeholder="Modelo"
				value={model}
				onChange={(e) => setModel(e.target.value)}
			/>

			<input
				className="form-control mb-3"
				placeholder="Propietario"
				value={ownerName}
				onChange={(e) => setOwnerName(e.target.value)}
			/>

			<div className="d-flex gap-2">
				<button type="submit" className="btn btn-success">
					Guardar
				</button>

				<button
					type="button"
					className="btn btn-secondary"
					onClick={() => navigate('/vehicles')}
				>
					Cancelar
				</button>
			</div>
		</form>
	);
};

export default VehicleForm;
