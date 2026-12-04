/*
  Aplicacion principal: mantiene la lista de tareas, permite crear tareas nuevas
  y actualiza el estado de las tareas marcadas como completadas.
*/
import { useState, useEffect } from 'react';
import type { TodoItem } from './types/todoItems';
import TodoBanner from './todoBanner';
import TodoCreator from './TodoCreator';
import TodoRow from './todoRow';
import VisibilityControl from './VisibilityControl';

const defaultTodos: TodoItem[] = [
	{ action: 'Buy Flowers', done: false },
	{ action: 'Get Shoes', done: false },
	{ action: 'Collect Tickets', done: true },
	{ action: 'Call Joe', done: false },
];

export default function App() {
	const [userName] = useState<string>('Adam');
	const [showCompleted, setShowCompleted] = useState<boolean>(true);

	// Carga inicial desde localStorage (se ejecuta una sola vez al montar)
	const [todoItems, setTodoItems] = useState<TodoItem[]>(() => {
		const data = localStorage.getItem('todos');

		return data ? (JSON.parse(data) as TodoItem[]) : defaultTodos;
	});

	// Persistencia automática cada vez que cambia todoItems
	useEffect(() => {
		localStorage.setItem('todos', JSON.stringify(todoItems));
	}, [todoItems]);

	const createNewTodo = (task: string) => {
		if (task !== '' && !todoItems.find((item) => item.action === task)) {
			setTodoItems([...todoItems, { action: task, done: false }]);
		}
	};

	const toggleTodo = (todo: TodoItem) => {
		setTodoItems(
			todoItems.map((item) =>
				item.action === todo.action ? { ...item, done: !item.done } : item,
			),
		);
	};

	const todoTableRows = (doneValue: boolean) =>
		todoItems
			.filter((item) => item.done === doneValue)
			.map((item) => (
				<TodoRow key={item.action} item={item} callback={toggleTodo} />
			));

	return (
		<div>
			<TodoBanner name={userName} tasks={todoItems} />

			<div className="container-fluid">
				<TodoCreator callback={createNewTodo} />

				<table className="table table-striped table-bordered">
					<thead>
						<tr>
							<th>Description</th>

							<th>Done</th>
						</tr>
					</thead>

					<tbody>{todoTableRows(false)}</tbody>
				</table>

				<div className="bg-secondary text-white text-center p-2">
					<VisibilityControl
						description="Completed Tasks"
						isChecked={showCompleted}
						callback={(checked) => setShowCompleted(checked)}
					/>
				</div>

				{showCompleted && (
					<table className="table table-striped table-bordered">
						<thead>
							<tr>
								<th>Description</th>

								<th>Done</th>
							</tr>
						</thead>

						<tbody>{todoTableRows(true)}</tbody>
					</table>
				)}
			</div>
		</div>
	);
}
