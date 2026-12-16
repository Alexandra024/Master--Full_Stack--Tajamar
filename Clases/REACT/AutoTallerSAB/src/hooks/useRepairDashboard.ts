import { useContext, useMemo, useState } from 'react';
import { RepairContext } from '../context/RepairContext';
import { VehicleContext } from '../context/VehicleContext';
import type { RepairStatus } from '../types/Repair';

// Tipo para el filtro de estados
type StatusFilter = 'ALL' | RepairStatus;

export function useRepairDashboard() {
	const { repairs } = useContext(RepairContext);
	const { vehicles } = useContext(VehicleContext);

	// Estados para búsqueda y filtrado
	const [search, setSearch] = useState('');
	const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');

	// Filtrar reparaciones y añadir información del vehículo
	const enrichedRepairs = useMemo(() => {
		return repairs
			.map((repair) => {
				const vehicle = vehicles.find((v) => v.id === repair.vehicleId);

				return {
					...repair,
					vehicleLabel: vehicle
						? `${vehicle.plate} (${vehicle.model})`
						: 'Vehículo eliminado',
					vehiclePlate: vehicle?.plate || '',
				};
			})
			.filter((repair) => {
				const matchesSearch =
					repair.description.toLowerCase().includes(search.toLowerCase()) ||
					repair.vehiclePlate.toLowerCase().includes(search.toLowerCase());

				const matchesStatus =
					statusFilter === 'ALL' || repair.status === statusFilter;

				return matchesSearch && matchesStatus;
			});
	}, [repairs, vehicles, search, statusFilter]);

	// Estadísticas calculadas sobre las reparaciones filtradas
	const stats = useMemo(() => {
		return {
			totalRevenue: enrichedRepairs
				.filter((r) => r.status === 'COMPLETED')
				.reduce((total, r) => total + r.cost, 0),

			activeCount: enrichedRepairs.filter(
				(r) => r.status === 'PENDING' || r.status === 'IN_PROGRESS',
			).length,

			completedCount: enrichedRepairs.filter((r) => r.status === 'COMPLETED')
				.length,
		};
	}, [enrichedRepairs]);

	return {
		enrichedRepairs,
		stats,
		search,
		setSearch,
		statusFilter,
		setStatusFilter,
	};
}
