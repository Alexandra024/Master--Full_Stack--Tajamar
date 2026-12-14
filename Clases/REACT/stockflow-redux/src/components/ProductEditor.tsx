import React, { useState } from 'react';

import { type Product } from '../types/Product';

interface ProductEditorProps {
	product: Product;

	saveCallback: (product: Product) => void;

	cancelCallback: () => void;
}

export const ProductEditor: React.FC<ProductEditorProps> = ({
	product,

	saveCallback,

	cancelCallback,
}) => {
	const [formData, setFormData] = useState<Product>({
		id: product.id,

		name: product.name || '',

		category: product.category || '',

		price: product.price || 0,
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;

		setFormData((prev) => ({
			...prev,

			[name]: name === 'price' ? Number(value) : value,
		}));
	};

	const handleSubmit = (e: React.SyntheticEvent) => {
		e.preventDefault();

		saveCallback(formData);
	};

	return (
		<form onSubmit={handleSubmit} className="m-2 p-3 border rounded bg-light">
			<h4 className="mb-3">
				{formData.id ? `Edit Product #${formData.id}` : 'Create Product'}
			</h4>

			<div className="mb-3">
				<label className="form-label">ID</label>

				<input
					className="form-control"
					name="id"
					disabled
					value={formData.id ?? ''}
				/>
			</div>

			<div className="mb-3">
				<label className="form-label">Name</label>

				<input
					className="form-control"
					name="name"
					value={formData.name}
					onChange={handleChange}
					required
				/>
			</div>

			<div className="mb-3">
				<label className="form-label">Category</label>

				<input
					className="form-control"
					name="category"
					value={formData.category}
					onChange={handleChange}
					required
				/>
			</div>

			<div className="mb-3">
				<label className="form-label">Price</label>

				<input
					type="number"
					step="0.01"
					className="form-control"
					name="price"
					value={formData.price}
					onChange={handleChange}
					required
				/>
			</div>

			<div className="text-center">
				<button type="submit" className="btn btn-primary me-2">
					Save
				</button>

				<button
					type="button"
					className="btn btn-secondary"
					onClick={cancelCallback}
				>
					Cancel
				</button>
			</div>
		</form>
	);
};
