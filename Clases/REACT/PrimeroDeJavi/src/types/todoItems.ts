// Define la estructura que debe tener cada tarea de la aplicacion.
export interface TodoItem {
	// Texto descriptivo de la tarea.
	action: string;

	// Indica si la tarea esta completada o pendiente.
	done: boolean;
}
