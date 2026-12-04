/*
  Representa una tarea en una fila de la tabla y comunica cambios de estado
  al componente padre mediante callback.
*/
import type { TodoItem } from './types/todoItems';

interface TodoRowProps {
	item: TodoItem;

	callback: (todo: TodoItem) => void;
}

export default function TodoRow({ item, callback }: TodoRowProps) {
	return (
		<tr>
			<td>{item.action}</td>

			<td>
				<input
					type="checkbox"
					checked={item.done}
					onChange={() => callback(item)}
											// la funcion => sin ella o esperaría hasta
											// que el usuario interactua con ella
				/>
			</td>
		</tr>
	);
}
