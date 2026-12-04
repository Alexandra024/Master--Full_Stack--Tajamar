import { useState, type ChangeEvent } from 'react';

export type EditorState = {
	name: string;

	order: string;
};

type EditorProps = {
	submit: (data: EditorState) => void;
};

export const Editor = ({ submit }: EditorProps) => {
	const [formState, setFormState] = useState<EditorState>({
		name: 'Cliente1',

		order: '',
	});

	const updateFormValue = (
		event: ChangeEvent<
			HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
		>,
	) => {
		const { name, value } = event.target;

		setFormState((prevState) => {
			const newState = {
				...prevState,

				[name]: value,
			} as EditorState;

			submit(newState);

			return newState;
		});
	};

	return (
		<div className="h5 bg-info text-white p-2">
			<div className="form-group">
				<label>Name:</label>

				<input
					className="form-control"
					name="name"
					value={formState.name}
					onChange={updateFormValue}
				/>
			</div>

			<div className="form-group">
				<label>Order:</label>

				<textarea
					className="form-control"
					name="order"
					value={formState.order}
					onChange={updateFormValue}
				/>
			</div>
		</div>
	);
};
