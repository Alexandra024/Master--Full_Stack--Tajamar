import { useState } from 'react';

import type { Product, Supplier } from './types';

import { useRestData } from './hooks/useRestData';

import ProductTable from './components/ProductTable';

import ProductEditor from './components/ProductEditor';

import SupplierTable from './components/SupplierTable';

import SupplierEditor from './components/SupplierEditor';

type ActiveSection = 'products' | 'suppliers';

export default function App() {
	// Control de la pestaña activa

	const [activeTab, setActiveTab] = useState<ActiveSection>('products');

	// 1. Instancia del Custom Hook para Products

	const {
		data: products,

		loading: loadingProducts,

		error: errorProducts,

		saveItem: saveProduct,

		deleteItem: deleteProduct,
	} = useRestData<Product>('products');

	// 2. Instancia del Custom Hook para Suppliers

	const {
		data: suppliers,

		loading: loadingSuppliers,

		error: errorSuppliers,

		saveItem: saveSupplier,

		deleteItem: deleteSupplier,
	} = useRestData<Supplier>('suppliers');

	// Estados de edición

	const [editingProduct, setEditingProduct] = useState<
		Product | null | undefined
	>(undefined);

	const [editingSupplier, setEditingSupplier] = useState<
		Supplier | null | undefined
	>(undefined);

	// Al cambiar de pestaña, cancelamos cualquier edición abierta

	const handleSelectTab = (tab: ActiveSection) => {
		setActiveTab(tab);

		setEditingProduct(undefined);

		setEditingSupplier(undefined);
	};

	const error = errorProducts || errorSuppliers;

	const loading =
		loadingProducts || (activeTab === 'suppliers' && loadingSuppliers);

	return (
		<div className="container-fluid mt-3">
			{error && (
				<div className="alert alert-danger" role="alert">
					{error}
				</div>
			)}

			<div className="row">
				{/* Columna izquierda: Selector de pestañas (igual que en el libro) */}

				<div className="col-3">
					<div className="d-grid gap-2">
						<button
							className={`btn text-start ${
								activeTab === 'products' ? 'btn-primary' : 'btn-outline-primary'
							}`}
							onClick={() => handleSelectTab('products')}
						>
							Products
						</button>

						<button
							className={`btn text-start ${
								activeTab === 'suppliers'
									? 'btn-primary'
									: 'btn-outline-primary'
							}`}
							onClick={() => handleSelectTab('suppliers')}
						>
							Suppliers
						</button>
					</div>
				</div>

				{/* Columna derecha: Contenido dinámico según la pestaña activa */}

				<div className="col-9">
					{loading ? (
						<div className="text-center p-5">
							<div className="spinner-border text-primary" role="status" />

							<p className="mt-2">Cargando {activeTab}...</p>
						</div>
					) : activeTab === 'products' ? (
						editingProduct !== undefined ? (
							<ProductEditor
								product={editingProduct}
								onSave={async (p) => {
									await saveProduct(p);

									setEditingProduct(undefined);
								}}
								onCancel={() => setEditingProduct(undefined)}
							/>
						) : (
							<div>
								<ProductTable
									products={products}
									onEdit={(p) => setEditingProduct(p)}
									onDelete={deleteProduct}
								/>

								<div className="text-center">
									<button
										className="btn btn-primary"
										onClick={() => setEditingProduct(null)}
									>
										Create Product
									</button>
								</div>
							</div>
						)
					) : editingSupplier !== undefined ? (
						<SupplierEditor
							supplier={editingSupplier}
							onSave={async (s) => {
								await saveSupplier(s);

								setEditingSupplier(undefined);
							}}
							onCancel={() => setEditingSupplier(undefined)}
						/>
					) : (
						<div>
							<SupplierTable
								suppliers={suppliers}
								products={products}
								onEdit={(s) => setEditingSupplier(s)}
								onDelete={deleteSupplier}
							/>

							<div className="text-center">
								<button
									className="btn btn-primary"
									onClick={() => setEditingSupplier(null)}
								>
									Create Supplier
								</button>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
