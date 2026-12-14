import React, { useState } from 'react';

import { useAppSelector, useAppDispatch } from '../store/hooks';

import { PRODUCTS } from '../store/dataTypes';

import { saveProduct, deleteProduct } from '../store/modelActionCreators';

import { type Product } from '../types/Product';

import { ProductTable } from './ProductTable';

import { ProductEditor } from './ProductEditor';

interface ProductDisplayProps {
	name: string;
}

export const ProductDisplay: React.FC<ProductDisplayProps> = () => {
	const products = useAppSelector((state) => state[PRODUCTS]);

	const dispatch = useAppDispatch();

	const [showEditor, setShowEditor] = useState<boolean>(false);

	const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

	const startEditing = (product: Product) => {
		setSelectedProduct(product);

		setShowEditor(true);
	};

	const createProduct = () => {
		setSelectedProduct({ name: '', category: '', price: 0 });

		setShowEditor(true);
	};

	const cancelEditing = () => {
		setShowEditor(false);

		setSelectedProduct(null);
	};

	const handleSave = (product: Product) => {
		dispatch(saveProduct(product));

		setShowEditor(false);

		setSelectedProduct(null);
	};

	const handleDelete = (product: Product) => {
		dispatch(deleteProduct(product));
	};

	if (showEditor && selectedProduct) {
		return (
			<ProductEditor
				key={selectedProduct.id || -1}
				product={selectedProduct}
				saveCallback={handleSave}
				cancelCallback={cancelEditing}
			/>
		);
	}

	return (
		<div className="m-2">
			<ProductTable
				products={products}
				editCallback={startEditing}
				deleteCallback={handleDelete}
			/>

			<div className="text-center">
				<button
					type="button"
					className="btn btn-primary m-1"
					onClick={createProduct}
				>
					Create Product
				</button>
			</div>
		</div>
	);
};
