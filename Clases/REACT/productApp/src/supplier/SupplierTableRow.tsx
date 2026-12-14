import type { Supplier } from '../types/Supplier';

type SupplierTableRowProps = {
	supplier: Supplier;

	onEdit: (supplier: Supplier) => void;

	onDelete: (supplier: Supplier) => void;
};

export const SupplierTableRow = ({
	supplier,

	onEdit,

	onDelete,
}: SupplierTableRowProps) => {
	return (
		<tr>
			<td>{supplier.id}</td>

			<td>{supplier.name}</td>

			<td>{supplier.city}</td>

			<td>{supplier.products.join(', ')}</td>

			<td>
				<button
					type="button"
					className="btn btn-sm btn-warning m-1"
					onClick={() => onEdit(supplier)}
				>
					Edit
				</button>

				<button
					type="button"
					className="btn btn-sm btn-danger m-1"
					onClick={() => onDelete(supplier)}
				>
					Delete
				</button>
			</td>
		</tr>
	);
};
