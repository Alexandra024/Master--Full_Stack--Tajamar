import { initialData, type InitialData } from './initialData';
import { STORE, UPDATE, DELETE } from './modelActionTypes';
import { type AppAction } from './modelActionCreators';
import { PRODUCTS, SUPPLIERS } from './dataTypes';

export const modelReducer = (
	state: InitialData = initialData,

	action: AppAction,
): InitialData => {
	switch (action.type) {
		case STORE:
			if (action.dataType === PRODUCTS) {
				return {
					...state,
					[PRODUCTS]: [...state[PRODUCTS], action.payload],
				};
			}

			return {
				...state,
				[SUPPLIERS]: [...state[SUPPLIERS], action.payload],
			};

		case UPDATE:
			if (action.dataType === PRODUCTS) {
				return {
					...state,
					[PRODUCTS]: state[PRODUCTS].map((p) =>
						p.id === action.payload.id ? action.payload : p,
					),
				};
			}

			return {
				...state,
				[SUPPLIERS]: state[SUPPLIERS].map((s) =>
					s.id === action.payload.id ? action.payload : s,
				),
			};

		case DELETE:
			return {
				...state,
				[action.dataType]: state[action.dataType].filter(
					(item) => item.id !== action.payload,
				),
			};

		default:
			return state;
	}
};
