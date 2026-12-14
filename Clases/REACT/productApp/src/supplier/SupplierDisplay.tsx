import { useState } from 'react';
import type { Supplier } from '../types/Supplier';
import { SupplierEditor } from './SupplierEditor';
import { SupplierTable } from './SupplierTable';

type SupplierDisplayProps = {
	name: string;

	suppliers: Supplier[];

	onSave: (supplier: Supplier) => void;

	onDelete: (supplier: Supplier) => void;
};

export const SupplierDisplay = ({
	suppliers,

	onSave,

	onDelete,
}: SupplierDisplayProps) => {
	const [editingSupplier, setEditingSupplier] =
		useState<Partial<Supplier> | null>(null);

	const handleSave = (supplier: Supplier) => {
		onSave(supplier);

		setEditingSupplier(null);
	};

	if (editingSupplier) {
		return (
			<SupplierEditor
				key={editingSupplier.id ?? 'new'}
				supplier={editingSupplier}
				onSave={handleSave}
				onCancel={() => setEditingSupplier(null)}
			/>
		);
	}

	return (
		<div className="m-2">
			<SupplierTable
				suppliers={suppliers}
				onEdit={setEditingSupplier}
				onDelete={onDelete}
			/>

			<div className="text-center">
				<button
					type="button"
					className="btn btn-primary m-1"
					onClick={() => setEditingSupplier({})}
				>
					Create Supplier
				</button>
			</div>
		</div>
	);
};
