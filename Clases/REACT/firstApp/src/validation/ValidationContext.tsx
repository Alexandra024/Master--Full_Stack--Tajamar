import { createContext, useState, useCallback, type ReactNode } from 'react';

// Define las operaciones y datos que estarán disponibles desde el contexto.
export type ValidationContextType = {
	// Mensajes de validación asociados a cada campo del formulario.
	errors: { [field: string]: string[] };
	// Indica qué campos han sido modificados por el usuario.
	dirty: { [field: string]: boolean };
	// Indica si el formulario completo ya fue enviado.
	formSubmitted: boolean;

	// Devuelve los mensajes de error de un campo concreto.
	getMessagesForField: (field: string) => string[];
	// Actualiza los mensajes de error de un campo.
	setFieldErrors: (field: string, messages: string[]) => void;
	// Marca un campo como modificado o sin modificar.
	setFieldDirty: (field: string, isDirty: boolean) => void;
	// Cambia el estado de envío del formulario.
	setFormSubmitted: (submitted: boolean) => void;
};

// Crea el contexto y establece valores iniciales vacíos para evitar errores
// antes de que exista un ValidationProvider. -- HOOK
export const ValidationContext = createContext<ValidationContextType>({
	errors: {},
	dirty: {},
	formSubmitted: false,

	getMessagesForField: () => [],
	setFieldErrors: () => {},
	setFieldDirty: () => {},
	setFormSubmitted: () => {},
});

// Propiedades del componente proveedor: recibe los componentes hijos que usarán el contexto.
type ValidationProviderProps = {
	children: ReactNode;
};

// Proveedor que almacena el estado de validación y lo comparte con toda la aplicación.
export const ValidationProvider = ({ children }: ValidationProviderProps) => {
	// Guarda los errores de validación por nombre de campo.
	const [errors, setErrors] = useState<{ [field: string]: string[] }>({});

	// Guarda qué campos han sido modificados por el usuario.
	const [dirty, setDirty] = useState<{ [field: string]: boolean }>({});

	// Guarda si el formulario fue enviado.
	const [formSubmitted, setFormSubmittedState] = useState(false);

	// Memoriza la función para obtener los mensajes de un campo.
	// Cuando cambia errors, React crea una nueva versión de esta función.
	const getMessagesForField = useCallback(
		(field: string) => errors[field] || [],

		[errors],
	);

	// Añade o reemplaza los errores de un campo sin borrar los demás.
	const setFieldErrors = (field: string, messages: string[]) => {
		setErrors((prev) => ({ ...prev, [field]: messages }));
	};

	// Actualiza el estado "dirty" de un campo concreto.
	const setFieldDirty = (field: string, isDirty: boolean) => {
		setDirty((prev) => ({ ...prev, [field]: isDirty }));
	};

	// Actualiza el estado que indica si el formulario fue enviado.
	const setFormSubmitted = (submitted: boolean) => {
		setFormSubmittedState(submitted);
	};

	return (
		// Hace disponibles los datos y funciones a todos los componentes descendientes.
		<ValidationContext.Provider
			value={{
				errors,
				dirty,
				formSubmitted,
				getMessagesForField,
				setFieldErrors,
				setFieldDirty,
				setFormSubmitted,
			}}
		>
			{children}
		</ValidationContext.Provider>
	);
};
