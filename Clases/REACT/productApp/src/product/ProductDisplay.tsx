import { useState } from 'react';
import type { Product } from '../types/Product';
import { ProductEditor } from './ProductEditor';
import { ProductTable } from './ProductTable';

type ProductDisplayProps = {
	name: string;

	products: Product[];

	onSave: (product: Product) => void;

	onDelete: (product: Product) => void;
};

export const ProductDisplay = ({
	products,

	onSave,

	onDelete,
}: ProductDisplayProps) => {
	const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(
		null,
	);

	const handleSave = (product: Product) => {
		onSave(product);

		setEditingProduct(null);
	};

	if (editingProduct) {
		return (
			<ProductEditor
				key={editingProduct.id ?? 'new'}
				product={editingProduct}
				onSave={handleSave}
				onCancel={() => setEditingProduct(null)}
			/>
		);
	}

	return (
		<div className="m-2">
			<ProductTable
				products={products}
				onEdit={setEditingProduct}
				onDelete={onDelete}
			/>

			<div className="text-center">
				<button
					type="button"
					className="btn btn-primary m-1"
					onClick={() => setEditingProduct({})}
				>
					Create Product
				</button>
			</div>
		</div>
	);
};
