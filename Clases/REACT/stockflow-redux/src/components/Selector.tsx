import React, { useState } from 'react';

interface SelectorProps {
	children: React.ReactElement<{ name: string }>[];
}

export const Selector: React.FC<SelectorProps> = ({ children }) => {
	const [selection, setSelection] = useState<string>(children[0].props.name);

	return (
		<div className="container-fluid">
			<div className="row">
				<div className="col-2">
					<div className="d-grid gap-2">
						{children.map((c) => {
							const name = c.props.name;

							const isSelected = selection === name;

							return (
								<button
									key={name}
									type="button"
									className={`btn text-start ${
										isSelected ? 'btn-primary active' : 'btn-outline-primary'
									}`}
									onClick={() => setSelection(name)}
								>
									{name}
								</button>
							);
						})}
					</div>
				</div>

				<div className="col-10">
					{children.find((c) => c.props.name === selection)}
				</div>
			</div>
		</div>
	);
};
