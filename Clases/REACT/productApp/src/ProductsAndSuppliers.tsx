import { useRef, useState } from 'react';
import { Selector } from './Selector';
import { ProductDisplay } from './product/ProductDisplay';
import { SupplierDisplay } from './supplier/SupplierDisplay';
import type { Product } from './types/Product';
import type { Supplier } from './types/Supplier';

const INITIAL_PRODUCTS: Product[] = [
	{ id: 1, name: 'Kayak', category: 'Watersports', price: 275 },
	{ id: 2, name: 'Lifejacket', category: 'Watersports', price: 48.95 },
	{ id: 3, name: 'Soccer Ball', category: 'Soccer', price: 19.5 },
];

const INITIAL_SUPPLIERS: Supplier[] = [
	{
		id: 1,
		name: 'Surf Dudes',
		city: 'San Jose',
		products: ['Kayak', 'Lifejacket'],
	},

	{
		id: 2,
		name: 'Field Supplies',
		city: 'New York',
		products: ['Soccer Ball'],
	},
];

export const ProductsAndSuppliers = () => {
	const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
	const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
	const nextId = useRef(100);

	const upsertItem = <T extends { id: number }>(list: T[], item: T): T[] => {
		if (item.id === 0) {
			const newItem = { ...item, id: nextId.current++ };

			return [...list, newItem];
		}

		return list.map((stored) => (stored.id === item.id ? item : stored));
	};

	const removeItem = <T extends { id: number }>(list: T[], item: T): T[] => {
		return list.filter((stored) => stored.id !== item.id);
	};

	const handleSaveProduct = (product: Product) => {
		setProducts((prev) => upsertItem(prev, product));
	};

	const handleDeleteProduct = (product: Product) => {
		setProducts((prev) => removeItem(prev, product));
	};

	const handleSaveSupplier = (supplier: Supplier) => {
		setSuppliers((prev) => upsertItem(prev, supplier));
	};

	const handleDeleteSupplier = (supplier: Supplier) => {
		setSuppliers((prev) => removeItem(prev, supplier));
	};

	return (
		<div>
			<Selector>
				<ProductDisplay
					name="Products"
					products={products}
					onSave={handleSaveProduct}
					onDelete={handleDeleteProduct}
				/>

				<SupplierDisplay
					name="Suppliers"
					suppliers={suppliers}
					onSave={handleSaveSupplier}
					onDelete={handleDeleteSupplier}
				/>
			</Selector>
		</div>
	);
};
