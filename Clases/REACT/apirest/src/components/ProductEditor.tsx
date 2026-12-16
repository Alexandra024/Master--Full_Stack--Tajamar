import { useState, useEffect, type ChangeEvent, type FormEvent } from 'react';

import type { Product } from '../types';

interface ProductEditorProps {
	product: Product | null;

	onSave: (product: Product) => void;
	onCancel: () => void;
}

const emptyProduct: Product = { name: '', category: '', price: 0 };

export default function ProductEditor({
	product,
	onSave,
	onCancel,
}: ProductEditorProps) {
	const [formData, setFormData] = useState<Product>(emptyProduct);

	// Sincroniza el formulario cuando se pulsa "Edit" en una fila

	useEffect(() => {
		setFormData(product ? { ...product } : emptyProduct);
	}, [product]);

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;

		setFormData((prev) => ({
			...prev,

			[name]: name === 'price' ? Number(value) : value,
		}));
	};

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();

		onSave(formData);
		setFormData(emptyProduct);
	};

	return (
		<form onSubmit={handleSubmit} className="p-3 border rounded bg-light">
			<h5 className="mb-3">
				{formData.id ? `Edit Product #${formData.id}` : 'Create Product'}
			</h5>

			<div className="mb-2">
				<label className="form-label">Name</label>

				<input
					className="form-control"
					name="name"
					value={formData.name}
					onChange={handleChange}
					required
				/>
			</div>

			<div className="mb-2">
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

				<button type="button" className="btn btn-secondary" onClick={onCancel}>
					Cancel
				</button>
			</div>
		</form>
	);
}
