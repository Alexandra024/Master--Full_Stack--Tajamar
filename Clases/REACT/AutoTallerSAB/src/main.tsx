import App from './App.tsx';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import { BrowserRouter } from 'react-router';
import { VehicleProvider } from './context/VehicleContext.tsx';
import { RepairProvider } from './context/RepairContext.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<BrowserRouter>
			{/* Contexto para gestionar los vehículos */}
			<VehicleProvider>
				{/* Contexto para gestionar las reparaciones */}
				<RepairProvider>
					<App />
				</RepairProvider>
			</VehicleProvider>
		</BrowserRouter>
	</React.StrictMode>,
);
