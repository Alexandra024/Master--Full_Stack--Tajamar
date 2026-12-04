/*
  Crea el formulario para escribir una tarea nueva y envia su texto al
  componente padre mediante la funcion callback.
*/
import { useState, type ChangeEvent } from 'react';

interface TodoCreatorProps {
	callback: (task: string) => void;
}

export default function TodoCreator({ callback }: TodoCreatorProps) {
	const [newItemText, setNewItemText] = useState<string>('');

	const updateNewTextValue = (event: ChangeEvent<HTMLInputElement>) => {
		setNewItemText(event.target.value);
	};

	const createNewTodo = () => {
		callback(newItemText);
		setNewItemText('');
	};

	return (
		<div className="my-1">
			<input
				className="form-control"
				value={newItemText}
				onChange={updateNewTextValue}
			/>

			<button className="btn btn-primary mt-1" onClick={createNewTodo}>
				Add
			</button>
		</div>
	);
}
