import type { Product } from '../types';

interface ProductTableProps {
	products: Product[];

	onEdit: (product: Product) => void;
	onDelete: (id: number) => void;
}

export default function ProductTable({
	products,
	onEdit,
	onDelete,
}: ProductTableProps) {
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
					<th>Actions</th>
				</tr>
			</thead>

			<tbody>
				{products.map((p) => (
					<tr key={p.id}>
						<td>{p.id}</td>
						<td>{p.name}</td>
						<td>{p.category}</td>
						<td className="text-end">${Number(p.price).toFixed(2)}</td>
						<td>
							<button
								className="btn btn-sm btn-warning me-2"
								onClick={() => onEdit(p)}
							>
								Edit
							</button>

							<button
								className="btn btn-sm btn-danger"
								onClick={() => p.id !== undefined && onDelete(p.id)}
							>
								Delete
							</button>
						</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
