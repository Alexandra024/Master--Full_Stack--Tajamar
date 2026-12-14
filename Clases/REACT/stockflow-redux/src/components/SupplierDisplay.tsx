import React, { useState } from 'react';

import { useAppSelector, useAppDispatch } from '../store/hooks';

import { SUPPLIERS } from '../store/dataTypes';

import { saveSupplier, deleteSupplier } from '../store/modelActionCreators';

import { type Supplier } from '../types/Supplier';

import { SupplierTable } from './SupplierTable';

import { SupplierEditor } from './SupplierEditor';

interface SupplierDisplayProps {
	name: string;
}

export const SupplierDisplay: React.FC<SupplierDisplayProps> = () => {
	const suppliers = useAppSelector((state) => state[SUPPLIERS]);

	const dispatch = useAppDispatch();

	const [showEditor, setShowEditor] = useState<boolean>(false);

	const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(
		null,
	);

	const startEditing = (supplier: Supplier) => {
		setSelectedSupplier(supplier);

		setShowEditor(true);
	};

	const createSupplier = () => {
		setSelectedSupplier({ name: '', city: '', products: [] });

		setShowEditor(true);
	};

	const cancelEditing = () => {
		setShowEditor(false);

		setSelectedSupplier(null);
	};

	const handleSave = (supplier: Supplier) => {
		dispatch(saveSupplier(supplier));

		setShowEditor(false);

		setSelectedSupplier(null);
	};

	const handleDelete = (supplier: Supplier) => {
		dispatch(deleteSupplier(supplier));
	};

	if (showEditor && selectedSupplier) {
		return (
			<SupplierEditor
				key={selectedSupplier.id || -1}
				supplier={selectedSupplier}
				saveCallback={handleSave}
				cancelCallback={cancelEditing}
			/>
		);
	}

	return (
		<div className="m-2">
			<SupplierTable
				suppliers={suppliers}
				editCallback={startEditing}
				deleteCallback={handleDelete}
			/>

			<div className="text-center">
				<button
					type="button"
					className="btn btn-primary m-1"
					onClick={createSupplier}
				>
					Create Supplier
				</button>
			</div>
		</div>
	);
};
