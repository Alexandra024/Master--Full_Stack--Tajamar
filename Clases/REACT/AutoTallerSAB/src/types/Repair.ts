export type RepairStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';

export type Repair = {
	id?: number;
	vehicleId: number;
	description: string;
	cost: number;
	status: RepairStatus;
};
