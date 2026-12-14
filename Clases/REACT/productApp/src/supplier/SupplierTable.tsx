import type { Supplier } from '../types/Supplier';

import { SupplierTableRow } from './SupplierTableRow';

type SupplierTableProps = {
	suppliers: Supplier[];

	onEdit: (supplier: Supplier) => void;

	onDelete: (supplier: Supplier) => void;
};

export const SupplierTable = ({
	suppliers,

	onEdit,

	onDelete,
}: SupplierTableProps) => {
	return (
		<table className="table table-sm table-striped table-bordered">
			<thead>
				<tr>
					<th colSpan={5} className="bg-primary text-white text-center h4 p-2">
						Suppliers
					</th>
				</tr>

				<tr>
					<th scope="col">ID</th>

					<th scope="col">Name</th>

					<th scope="col">City</th>

					<th scope="col">Products</th>

					<th scope="col">Actions</th>
				</tr>
			</thead>

			<tbody>
				{suppliers.length === 0 ? (
					<tr>
						<td colSpan={5} className="text-center text-muted py-3">
							No suppliers available.
						</td>
					</tr>
				) : (
					suppliers.map((supplier) => (
						<SupplierTableRow
							key={supplier.id}
							supplier={supplier}
							onEdit={onEdit}
							onDelete={onDelete}
						/>
					))
				)}
			</tbody>
		</table>
	);
};
