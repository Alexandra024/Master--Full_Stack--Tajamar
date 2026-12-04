import { useState } from 'react';
import { Editor } from './components/Editor';
import { Display } from './components/Display';
import type { FormValues } from './types'

export default function App() {
	const [formData, setFormData] = useState<FormValues>({});

	return (
		<div className="container-fluid">
			<div className="row p-2">
				<div className="col-6">
					<Editor submit={setFormData} />
				</div>

				<div className="col-6">
					<Display data={formData} />
				</div>
			</div>
		</div>
	);
}
