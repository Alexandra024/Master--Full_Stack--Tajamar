import { createContext, useState } from 'react';
import { type Repair } from '../types/Repair';
import { repairs as initialRepairs } from '../data/repairs';

// Comparte las reparaciones y sus operaciones CRUD con los componentes hijos.
type RepairContextType = {
	repairs: Repair[];
	addRepair: (r: Repair) => void;
	updateRepair: (r: Repair) => void;
	deleteRepair: (id: number) => void;
};

export const RepairContext = createContext<RepairContextType>(
	{} as RepairContextType,
);

// Mantiene las reparaciones en memoria e inicializa el estado con los datos de ejemplo.
export const RepairProvider = ({ children }: { children: React.ReactNode }) => {
	const [repairs, setRepairs] = useState<Repair[]>(initialRepairs);

	const addRepair = (repair: Repair) => {
		setRepairs((prev) => [...prev, { ...repair, id: Date.now() }]);
	};

	const updateRepair = (repair: Repair) => {
		setRepairs((prev) => prev.map((r) => (r.id === repair.id ? repair : r)));
	};

	const deleteRepair = (id: number) => {
		setRepairs((prev) => prev.filter((r) => r.id !== id));
	};

	return (
		<RepairContext.Provider
			value={{ repairs, addRepair, updateRepair, deleteRepair }}
		>
			{children}
		</RepairContext.Provider>
	);
};
