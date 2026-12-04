import type { FormValues } from '../types';

type DisplayProps = {
	data: FormValues;
};

export const Display = ({ data }: DisplayProps) => {
	const formatValue = (value: unknown): string =>
		Array.isArray(value)
			? value.join(', ')
			: value !== null && value !== undefined
				? String(value)
				: '';

	const keys = Object.keys(data);

	if (keys.length === 0) {
		return <div className="h5 bg-secondary p-2 text-white">No Data</div>;
	}

	return (
		<div className="container-fluid bg-secondary p-2">
			{keys.map((key) => (
				<div key={key} className="row h5 text-white">
					<div className="col">{key}:</div>

					<div className="col">{formatValue(data[key])}</div>
				</div>
			))}
		</div>
	);
};
