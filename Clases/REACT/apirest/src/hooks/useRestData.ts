import { useState, useEffect, useCallback } from 'react';

import axios from 'axios';

import { restDataSource } from '../api/restDataSource';

export function useRestData<T extends { id?: number }>(resource: string) {
	const [data, setData] = useState<T[]>([]);

	const [loading, setLoading] = useState<boolean>(true);

	const [error, setError] = useState<string | null>(null);

	// 1. Carga inicial de datos (GET) al montar el componente

	useEffect(() => {
		const controller = new AbortController();

		setLoading(true);

		setError(null);

		restDataSource

			.getAll<T>(resource, controller.signal)

			.then((items) => {
				setData(items);

				setLoading(false);
			})

			.catch((err) => {
				if (!axios.isCancel(err)) {
					setError(`Error al conectar con el servidor: ${err.message}`);

					setLoading(false);
				}
			});

		// Función de limpieza si el componente se desmonta antes de terminar

		return () => controller.abort();
	}, [resource]);

	// 2. Crear (POST) o Actualizar (PUT) según si el elemento tiene 'id'

	const saveItem = useCallback(
		async (item: T) => {
			try {
				setError(null);

				if (item.id === undefined) {
					const created = await restDataSource.store<T>(resource, item);

					setData((prev) => [...prev, created]);
				} else {
					const updated = await restDataSource.update<T>(resource, item);

					setData((prev) =>
						prev.map((el) => (el.id === updated.id ? updated : el)),
					);
				}
			} catch (err: any) {
				setError(`Error al guardar el registro: ${err.message}`);
			}
		},
		[resource],
	);

	// 3. Eliminar (DELETE)

	const deleteItem = useCallback(
		async (id: number) => {
			try {
				setError(null);

				await restDataSource.delete(resource, id);

				setData((prev) => prev.filter((el) => el.id !== id));
			} catch (err: any) {
				setError(`Error al eliminar el registro: ${err.message}`);
			}
		},
		[resource],
	);

	return { data, loading, error, saveItem, deleteItem };
}
