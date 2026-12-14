import React from 'react';

import { type Product } from '../types/Product';

interface ProductTableProps {
	products: Product[];

	editCallback: (product: Product) => void;

	deleteCallback: (product: Product) => void;
}

export const ProductTable: React.FC<ProductTableProps> = ({
	products,

	editCallback,

	deleteCallback,
}) => {
	return (
		<table className="table table-sm table-striped table-bordered">
			<thead>
				<tr>
					<th colSpan={5} className="bg-primary text-white text-center h4 p-2">
						Products
					</th>
				</tr>

				<tr>
					<th>ID</th>

					<th>Name</th>

					<th>Category</th>

					<th className="text-end">Price</th>

					<th className="text-center">Actions</th>
				</tr>
			</thead>

			<tbody>
				{products.map((p) => (
					<tr key={p.id}>
						<td>{p.id}</td>

						<td>{p.name}</td>

						<td>{p.category}</td>

						<td className="text-end">${Number(p.price).toFixed(2)}</td>

						<td className="text-center">
							<button
								type="button"
								className="btn btn-sm btn-warning me-2"
								onClick={() => editCallback(p)}
							>
								Edit
							</button>

							<button
								type="button"
								className="btn btn-sm btn-danger"
								onClick={() => deleteCallback(p)}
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
