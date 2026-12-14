import { PRODUCTS, SUPPLIERS } from './dataTypes';
import { STORE, UPDATE, DELETE } from './modelActionTypes';
import { type Product } from '../types/Product';
import { type Supplier } from '../types/Supplier';

let idCounter = 100;

// Tipos de acción (Unión discriminada)

export type StoreAction =
	| { type: typeof STORE; dataType: typeof PRODUCTS; payload: Product }
	| { type: typeof STORE; dataType: typeof SUPPLIERS; payload: Supplier };

export type UpdateAction =
	| { type: typeof UPDATE; dataType: typeof PRODUCTS; payload: Product }
	| { type: typeof UPDATE; dataType: typeof SUPPLIERS; payload: Supplier };

export type DeleteAction =
	| { type: typeof DELETE; dataType: typeof PRODUCTS; payload: number }
	| { type: typeof DELETE; dataType: typeof SUPPLIERS; payload: number };

export type AppAction = StoreAction | UpdateAction | DeleteAction;

// --------------------

// Funciones internas por tipo

// --------------------

const createSaveProduct = (product: Product): StoreAction | UpdateAction => {
	if (!product.id) {
		return {
			type: STORE,
			dataType: PRODUCTS,
			payload: { ...product, id: idCounter++ },
		};
	} else {
		return { type: UPDATE, dataType: PRODUCTS, payload: product };
	}
};

const createSaveSupplier = (supplier: Supplier): StoreAction | UpdateAction => {
	if (!supplier.id) {
		return {
			type: STORE,
			dataType: SUPPLIERS,
			payload: { ...supplier, id: idCounter++ },
		};
	} else {
		return { type: UPDATE, dataType: SUPPLIERS, payload: supplier };
	}
};

// --------------------

// Action creators públicos

// --------------------

export const saveProduct = (product: Product) => createSaveProduct(product);
export const saveSupplier = (supplier: Supplier) => createSaveSupplier(supplier);

export const deleteProduct = (product: Product): DeleteAction => ({
	type: DELETE,

	dataType: PRODUCTS,

	payload: product.id!,
});

export const deleteSupplier = (supplier: Supplier): DeleteAction => ({
	type: DELETE,

	dataType: SUPPLIERS,

	payload: supplier.id!,
});
