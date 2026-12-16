import { createContext, useState } from 'react';
import { type Vehicle } from '../types/Vehicle';
import { vehicles as initialVehicles } from '../data/vehicles';

// Comparte los vehículos y sus operaciones CRUD con los componentes hijos.
type VehicleContextType = {
	vehicles: Vehicle[];
	addVehicle: (v: Vehicle) => void;
	updateVehicle: (v: Vehicle) => void;
	deleteVehicle: (id: number) => void;
};

export const VehicleContext = createContext<VehicleContextType>(
	{} as VehicleContextType,
);

// Mantiene los vehículos en memoria e inicializa el estado con los datos de ejemplo.
export const VehicleProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);

	const addVehicle = (vehicle: Vehicle) => {
		setVehicles((prev) => [...prev, { ...vehicle, id: Date.now() }]);
	};

	const updateVehicle = (vehicle: Vehicle) => {
		setVehicles((prev) => prev.map((v) => (v.id === vehicle.id ? vehicle : v)));
	};

	const deleteVehicle = (id: number) => {
		setVehicles((prev) => prev.filter((v) => v.id !== id));
	};

	return (
		<VehicleContext.Provider
			value={{ vehicles, addVehicle, updateVehicle, deleteVehicle }}
		>
			{children}
		</VehicleContext.Provider>
	);
};
