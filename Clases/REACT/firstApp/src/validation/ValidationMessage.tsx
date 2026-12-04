import { useContext } from 'react';

import { ValidationContext } from './ValidationContext';

type ValidationMessageProps = {
	field: string; // Nombre del campo del formulario
};

export const ValidationMessage = ({ field }: ValidationMessageProps) => {
	const ctx = useContext(ValidationContext);

	// Por seguridad, si context no existe retornamos null

	if (!ctx) return null;

	const messages = ctx.getMessagesForField(field);

	if (messages.length === 0) return null;

	return (
		<>
			{messages.map((err, idx) => (
				<div
					className="small bg-danger text-white mt-1 p-1"
					key={idx} // mejor usar idx si puede repetirse el mensaje
				>
					{err}
				</div>
			))}
		</>
	);
};
