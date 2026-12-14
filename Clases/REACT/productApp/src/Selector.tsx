import {
	Children,
	isValidElement,
	useState,
	type MouseEvent,
	type ReactElement,
	type ReactNode,
} from 'react';

type NamedElement = ReactElement<{ name: string }>;

type SelectorProps = {
	children: ReactNode;
};

export const Selector = ({ children }: SelectorProps) => {
	const validChildren = Children.toArray(children).filter(
		(child): child is NamedElement =>
			isValidElement<{ name?: unknown }>(child) &&
			typeof child.props.name === 'string',
	);

	const [selection, setSelection] = useState<string>(
		() => validChildren[0]?.props.name ?? '',
	);

	const handleSelection = (ev: MouseEvent<HTMLButtonElement>) => {
		setSelection(ev.currentTarget.name);
	};

	return (
		<div className="container-fluid">
			<div className="row">
				<div className="col-2">
					{validChildren.map((child) => {
						const { name } = child.props;

						const isSelected = selection === name;

						return (
							<button
								key={name}
								type="button"
								name={name}
								onClick={handleSelection}
								className={`btn btn-block m-2 ${
									isSelected ? 'btn-primary active' : 'btn-secondary'
								}`}
							>
								{name}
							</button>
						);
					})}
				</div>

				<div className="col">
					{validChildren.filter((child) => child.props.name === selection)}
				</div>
			</div>
		</div>
	);
};
