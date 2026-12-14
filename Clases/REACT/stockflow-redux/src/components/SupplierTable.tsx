import React from 'react';

import { type Supplier } from '../types/Supplier';

interface SupplierTableProps {
	suppliers: Supplier[];

	editCallback: (supplier: Supplier) => void;

	deleteCallback: (supplier: Supplier) => void;
}

export const SupplierTable: React.FC<SupplierTableProps> = ({
	suppliers,

	editCallback,

	deleteCallback,
}) => {
	return (
		<table className="table table-sm table-striped table-bordered">
			<thead>
				<tr>
					<th colSpan={5} className="bg-primary text-white text-center h4 p-2">
						Suppliers
					</th>
				</tr>

				<tr>
					<th>ID</th>

					<th>Name</th>

					<th>City</th>

					<th>Products</th>

					<th className="text-center">Actions</th>
				</tr>
			</thead>

			<tbody>
				{suppliers.map((s) => (
					<tr key={s.id}>
						<td>{s.id}</td>

						<td>{s.name}</td>

						<td>{s.city}</td>

						<td>{s.products.join(', ')}</td>

						<td className="text-center">
							<button
								type="button"
								className="btn btn-sm btn-warning me-2"
								onClick={() => editCallback(s)}
							>
								Edit
							</button>

							<button
								type="button"
								className="btn btn-sm btn-danger"
								onClick={() => deleteCallback(s)}
							>
								Delete
							</button>
						</td>
					</tr>
				))}
			</tbody>
		</table>
	);
};
