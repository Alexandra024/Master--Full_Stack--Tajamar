import { useState, type ChangeEvent, type SubmitEvent } from 'react';

import type { Supplier } from '../types/Supplier';

type SupplierEditorProps = {
	supplier: Partial<Supplier>;

	onSave: (supplier: Supplier) => void;

	onCancel: () => void;
};

export const SupplierEditor = ({
	supplier,

	onSave,

	onCancel,
}: SupplierEditorProps) => {
	const [formData, setFormData] = useState({
		id: supplier.id ?? 0,

		name: supplier.name ?? '',

		city: supplier.city ?? '',

		productsText: supplier.products?.join(', ') ?? '',
	});

	const handleChange = (ev: ChangeEvent<HTMLInputElement>) => {
		const { name, value } = ev.target;

		setFormData((prev) => ({
			...prev,

			[name]: value,
		}));
	};

	const handleSubmit = (ev: SubmitEvent<HTMLFormElement>) => {
		ev.preventDefault();

		const products = formData.productsText

			.split(',')

			.map((v) => v.trim())

			.filter((v) => v !== '');

		onSave({
			id: formData.id,

			name: formData.name,

			city: formData.city,

			products,
		});
	};

	return (
		<form className="m-2" onSubmit={handleSubmit}>
			<div className="form-group">
				<label htmlFor="supplier-id">ID</label>

				<input
					id="supplier-id"
					className="form-control"
					name="id"
					disabled
					value={formData.id}
				/>
			</div>

			<div className="form-group">
				<label htmlFor="supplier-name">Name</label>

				<input
					id="supplier-name"
					className="form-control"
					name="name"
					required
					value={formData.name}
					onChange={handleChange}
				/>
			</div>

			<div className="form-group">
				<label htmlFor="supplier-city">City</label>

				<input
					id="supplier-city"
					className="form-control"
					name="city"
					required
					value={formData.city}
					onChange={handleChange}
				/>
			</div>

			<div className="form-group">
				<label htmlFor="supplier-products">Products (comma-separated)</label>

				<input
					id="supplier-products"
					className="form-control"
					name="productsText"
					placeholder="e.g. Kayak, Lifejacket"
					value={formData.productsText}
					onChange={handleChange}
				/>
			</div>

			<div className="text-center">
				<button type="submit" className="btn btn-primary m-1">
					Save
				</button>

				<button type="button" className="btn btn-secondary" onClick={onCancel}>
					Cancel
				</button>
			</div>
		</form>
	);
};
