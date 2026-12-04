/*
  Controla mediante un checkbox si deben mostrarse las tareas completadas
  o no completadas y comunica el cambio al componente padre.
*/
import type { ChangeEvent } from 'react';

interface VisibilityControlProps {
	description: string;
	isChecked: boolean;
	callback: (checked: boolean) => void;
}

export default function VisibilityControl({
	description,
	isChecked,
	callback,
}: VisibilityControlProps) {

	return (
		<div className="form-check">
			<input
				className="form-check-input"
				type="checkbox"
				checked={isChecked}
				onChange={(e: ChangeEvent<HTMLInputElement>) =>
					callback(e.target.checked)
				}
			/>

			<label className="form-check-label">Show {description}</label>
		</div>
	);
}
