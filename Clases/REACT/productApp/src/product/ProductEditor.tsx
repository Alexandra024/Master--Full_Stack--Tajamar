import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { Product } from '../types/Product';

type ProductEditorProps = {
	product: Partial<Product>;

	onSave: (product: Product) => void;

	onCancel: () => void;
};

export const ProductEditor = ({
	product,

	onSave,

	onCancel,
}: ProductEditorProps) => {
	const [formData, setFormData] = useState<Product>({
		id: product.id ?? 0,

		name: product.name ?? '',

		category: product.category ?? '',

		price: product.price ?? 0,
	});

	const handleChange = (ev: ChangeEvent<HTMLInputElement>) => {
		const { name, value } = ev.target;

		setFormData((prev) => ({
			...prev,

			[name]: name === 'price' ? Number(value) : value,
		}));
	};

	const handleSubmit = (ev: SubmitEvent<HTMLFormElement>) => {
		ev.preventDefault();

		onSave(formData);
	};

	return (
		<form className="m-2" onSubmit={handleSubmit}>
			<div className="form-group">
				<label htmlFor="product-id">ID</label>

				<input
					id="product-id"
					className="form-control"
					name="id"
					disabled
					value={formData.id}
				/>
			</div>

			<div className="form-group">
				<label htmlFor="product-name">Name</label>

				<input
					id="product-name"
					className="form-control"
					name="name"
					required
					value={formData.name}
					onChange={handleChange}
				/>
			</div>

			<div className="form-group">
				<label htmlFor="product-category">Category</label>

				<input
					id="product-category"
					className="form-control"
					name="category"
					required
					value={formData.category}
					onChange={handleChange}
				/>
			</div>

			<div className="form-group">
				<label htmlFor="product-price">Price</label>

				<input
					id="product-price"
					type="number"
					step="0.01"
					min="0"
					className="form-control"
					name="price"
					required
					value={formData.price}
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
