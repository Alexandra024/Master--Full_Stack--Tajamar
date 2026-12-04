/*
  Muestra el titulo de la lista y calcula cuantos elementos pendientes tiene.
*/
import type { TodoItem } from './types/todoItems';

interface TodoBannerProps {
	name: string;

	tasks: TodoItem[];
}

export default function TodoBanner({ name, tasks }: TodoBannerProps) {
	return (
		<h4 className="bg-primary text-white text-center p-2">
			{name}'s To Do List ({tasks.filter((t) => !t.done).length} items to do)
		</h4>
	);
}
