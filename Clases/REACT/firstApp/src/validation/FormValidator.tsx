import React, { useState, useCallback, useMemo, type ReactNode } from 'react';

import {
	ValidationContext,
	type ValidationContextType,
} from './ValidationContext';

import {
	ValidateData,
	type ValidationRules,
	type FormData,
} from './Validation';

type FormValidatorProps<T extends FormData> = {
	data: T;
	rules: ValidationRules;
	submit: (data: T) => void;
	children?: ReactNode;
};

export const FormValidator = <T extends FormData>({
	data,
	rules,
	submit,
	children,
}: FormValidatorProps<T>) => {
	const [errors, setErrors] = useState(() => ValidateData(data, rules));

	const [dirty, setDirty] = useState<{ [field: string]: boolean }>({});

	const [formSubmitted, setFormSubmitted] = useState(false);

	React.useEffect(() => {
		setErrors(ValidateData(data, rules));
	}, [data, rules]);

	const getMessagesForField = useCallback(
		(field: string) =>
			formSubmitted || dirty[field] ? errors[field] || [] : [],

		[errors, dirty, formSubmitted],
	);

	const formValid = useMemo(() => Object.keys(errors).length === 0, [errors]);

	const handleChange = (ev: React.FormEvent<HTMLDivElement>) => {
		const target = ev.target as
			| HTMLInputElement
			| HTMLSelectElement
			| HTMLTextAreaElement;

		const name = target.name;

		setDirty((prev) => ({ ...prev, [name]: true }));
	};

	const handleClick = () => {
		setFormSubmitted(true);

		if (formValid) {
			submit(data);
		}
	};

	const getButtonClasses = () =>
		formSubmitted && !formValid ? 'btn-danger' : 'btn-primary';

	const contextValue: ValidationContextType = {
		errors,
		dirty,
		formSubmitted,
		getMessagesForField,

		setFieldErrors: (field, messages) =>
			setErrors((prev) => ({ ...prev, [field]: messages })),

		setFieldDirty: (field, isDirty) =>
			setDirty((prev) => ({ ...prev, [field]: isDirty })),

		setFormSubmitted,
	};

	return (
		<>
			<ValidationContext.Provider value={contextValue}>
				<div onChangeCapture={handleChange}>{children}</div>
			</ValidationContext.Provider>

			<div className="text-center mt-3">
				<button
					className={`btn ${getButtonClasses()}`}
					onClick={handleClick}
					disabled={formSubmitted && !formValid}
				>
					Submit
				</button>
			</div>
		</>
	);
};
