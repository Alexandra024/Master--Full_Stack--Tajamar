import axios from 'axios';

const BASE_URL = 'http://localhost:3500';

export const restDataSource = {
	getAll: async <T>(resource: string, signal?: AbortSignal): Promise<T[]> => {
		const response = await axios.get<T[]>(`${BASE_URL}/${resource}`, {
			signal,
		});

		return response.data;
	},

	store: async <T>(resource: string, data: T): Promise<T> => {
		const response = await axios.post<T>(`${BASE_URL}/${resource}`, data);

		return response.data;
	},

	update: async <T extends { id?: number }>(
		resource: string,
		data: T,
	): Promise<T> => {
		const response = await axios.put<T>(
			`${BASE_URL}/${resource}/${data.id}`,
			data,
		);

		return response.data;
	},

	delete: async (resource: string, id: number): Promise<void> => {
		await axios.delete(`${BASE_URL}/${resource}/${id}`);
	},
};
