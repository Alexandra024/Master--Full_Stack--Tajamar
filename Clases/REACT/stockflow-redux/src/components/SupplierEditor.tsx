import React, { useState } from 'react';

import { type Supplier } from '../types/Supplier';

interface SupplierEditorProps {
	supplier: Supplier;

	saveCallback: (supplier: Supplier) => void;

	cancelCallback: () => void;
}

export const SupplierEditor: React.FC<SupplierEditorProps> = ({
	supplier,

	saveCallback,

	cancelCallback,
}) => {
	const [formData, setFormData] = useState({
		id: supplier.id,

		name: supplier.name || '',

		city: supplier.city || '',

		productsText: supplier.products ? supplier.products.join(', ') : '',
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;

		setFormData((prev) => ({
			...prev,

			[name]: value,
		}));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		const productsArray = formData.productsText

			.split(',')

			.map((item) => item.trim())

			.filter((item) => item.length > 0);

		saveCallback({
			id: formData.id,

			name: formData.name,

			city: formData.city,

			products: productsArray,
		});
	};

	return (
		<form onSubmit={handleSubmit} className="m-2 p-3 border rounded bg-light">
			<h4 className="mb-3">
				{formData.id ? `Edit Supplier #${formData.id}` : 'Create Supplier'}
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
				<label className="form-label">City</label>

				<input
					className="form-control"
					name="city"
					value={formData.city}
					onChange={handleChange}
					required
				/>
			</div>

			<div className="mb-3">
				<label className="form-label">Products (separados por comas)</label>

				<input
					className="form-control"
					name="productsText"
					value={formData.productsText}
					onChange={handleChange}
					placeholder="Ej. Trail Shoes, Running Socks"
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
