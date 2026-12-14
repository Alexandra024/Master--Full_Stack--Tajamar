import type { Product } from '../types/Product';
import { ProductTableRow } from './ProductTableRow';

type ProductTableProps = {
	products: Product[];

	onEdit: (product: Product) => void;

	onDelete: (product: Product) => void;
};

export const ProductTable = ({
	products,

	onEdit,

	onDelete,
}: ProductTableProps) => {
	return (
		<table className="table table-sm table-striped table-bordered">
			<thead>
				<tr>
					<th colSpan={5} className="bg-primary text-white text-center h4 p-2">
						Products
					</th>
				</tr>

				<tr>
					<th scope="col">ID</th>

					<th scope="col">Name</th>

					<th scope="col">Category</th>

					<th scope="col" className="text-right">
						Price
					</th>

					<th scope="col">Actions</th>
				</tr>
			</thead>

			<tbody>
				{products.length === 0 ? (
					<tr>
						<td colSpan={5} className="text-center text-muted py-3">
							No products available.
						</td>
					</tr>
				) : (
					products.map((product) => (
						<ProductTableRow
							key={product.id}
							product={product}
							onEdit={onEdit}
							onDelete={onDelete}
						/>
					))
				)}
			</tbody>
		</table>
	);
};
