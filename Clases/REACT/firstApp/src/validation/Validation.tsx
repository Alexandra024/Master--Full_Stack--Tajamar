import validator from 'validator';

// Biblioteca externa con funciones para comprobar valores vacíos, longitudes,
// textos alfabéticos, correos electrónicos y coincidencias.

// Define todas las reglas de validación que puede tener un campo.
export type FieldRule = {
	// Obliga a que el campo tenga un valor distinto de una cadena vacía.
	required?: boolean;
	// Establece el número mínimo de caracteres permitido.
	minlength?: number;
	// Permite únicamente caracteres alfabéticos.
	alpha?: boolean;
	// Obliga a que el valor tenga formato de correo electrónico.
	email?: boolean;
	// Guarda el nombre de otro campo cuyo valor debe coincidir.
	equals?: string;
	// Indica que el campo debe ser verdadero, normalmente un checkbox marcado.
	true?: boolean;
};

// Asocia cada nombre de campo con su conjunto de reglas.
export type ValidationRules = {
	[field: string]: FieldRule;
};

// Representa los valores introducidos en el formulario.
// Un campo puede contener texto o un valor booleano.
export type FormData = {
	[field: string]: string | boolean;
};

// Representa los errores encontrados: cada campo puede tener varios mensajes.
export type ValidationErrors = {
	[field: string]: string[];
};

// Recibe los datos del formulario y sus reglas, y devuelve los errores encontrados.
export function ValidateData(
	data: FormData,
	rules: ValidationRules,
): ValidationErrors {
	// Resultado que contendrá únicamente los campos con errores.
	const errors: ValidationErrors = {};

	// Recorre cada campo definido en las reglas de validación.
	Object.keys(rules).forEach((field) => {
		// Obtiene las reglas del campo actual.
		const fieldRules = rules[field];

		// Obtiene el valor introducido para el campo actual.
		const value = data[field];

		// Acumula aquí todos los errores detectados en este campo.
		const fieldErrors: string[] = [];

		// Si la regla exige true, valida que el campo sea un checkbox marcado.
		if (fieldRules.true) {
			if (value !== true) {
				fieldErrors.push('Must be checked');
			}
		} else {
			// Convierte el valor a texto; los valores nulos o indefinidos quedan vacíos.
			const strVal = String(value ?? '');

			// Comprueba si el campo es obligatorio y está vacío.
			if (fieldRules.required && validator.isEmpty(strVal)) {
				fieldErrors.push('Value required');
			}

			// Las validaciones restantes solo se aplican si el campo no está vacío.
			if (!validator.isEmpty(strVal)) {
				// Comprueba que el texto tenga la longitud mínima indicada.
				if (
					fieldRules.minlength &&
					!validator.isLength(strVal, { min: fieldRules.minlength })
				) {
					fieldErrors.push(`Enter at least ${fieldRules.minlength} characters`);
				}

				// Comprueba que el valor contenga solo letras.
				if (fieldRules.alpha && !validator.isAlpha(strVal)) {
					fieldErrors.push('Enter only letters');
				}

				// Comprueba que el valor tenga el formato de un email válido.
				if (fieldRules.email && !validator.isEmail(strVal)) {
					fieldErrors.push('Enter a valid email address');
				}

				// Comprueba que el valor coincida con el campo indicado por equals.
				if (
					fieldRules.equals &&
					!validator.equals(strVal, String(data[fieldRules.equals] ?? ''))
				) {
					fieldErrors.push("Values don't match");
				}
			}
		}

		// Guarda los errores encontrados para este campo únicamente si existen.
		if (fieldErrors.length > 0) {
			errors[field] = fieldErrors;
		}
	});

	// Devuelve el objeto con los errores del formulario.
	return errors;
}
