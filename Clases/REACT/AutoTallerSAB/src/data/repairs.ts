import { type Repair } from '../types/Repair';

export const repairs: Repair[] = [
	{
		id: 101,
		vehicleId: 1, // Toyota Corolla (tiene reparación activa -> NO se debe poder borrar)
		description: 'Sustitución de pastillas y discos de freno delanteros',
		cost: 240,
		status: 'IN_PROGRESS',
	},
	{
		id: 102,
		vehicleId: 1, // Toyota Corolla (también tiene historial completado -> suma a totalRevenue)
		description: 'Revisión anual, cambio de aceite y filtro',
		cost: 135,
		status: 'COMPLETED',
	},
	{
		id: 103,
		vehicleId: 2, // SEAT León (pendiente -> NO se debe poder borrar y permite probar 'Avanzar estado')
		description: 'Diagnóstico fallo testigo motor y sensor O2',
		cost: 180,
		status: 'PENDING',
	},
	{
		id: 104,
		vehicleId: 3, // VW Golf (solo tiene historial completado -> SÍ se puede borrar, dejando reparación huérfana)
		description: 'Cambio de batería AGM 70Ah y codificación',
		cost: 210,
		status: 'COMPLETED',
	},
	{
		id: 105,
		vehicleId: 2, // SEAT León (segunda orden pendiente)
		description: 'Alineación y equilibrado de neumáticos',
		cost: 65,
		status: 'PENDING',
	},
];
