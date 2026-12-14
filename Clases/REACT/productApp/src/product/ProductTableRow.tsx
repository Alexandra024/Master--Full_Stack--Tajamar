import type { Product } from '../types/Product';

type ProductTableRowProps = {
	product: Product;

	onEdit: (product: Product) => void;

	onDelete: (product: Product) => void;
};

export const ProductTableRow = ({
	product,

	onEdit,

	onDelete,
}: ProductTableRowProps) => {
	return (
		<tr>
			<td>{product.id}</td>

			<td>{product.name}</td>

			<td>{product.category}</td>

			<td className="text-right">${Number(product.price).toFixed(2)}</td>

			<td>
				<button
					type="button"
					className="btn btn-sm btn-warning m-1"
					onClick={() => onEdit(product)}
				>
					Edit
				</button>

				<button
					type="button"
					className="btn btn-sm btn-danger m-1"
					onClick={() => onDelete(product)}
				>
					Delete
				</button>
			</td>
		</tr>
	);
};
