/*
  Punto de entrada: monta la aplicacion React dentro del elemento "root"
  y activa StrictMode junto con los estilos globales de Bootstrap.
*/
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
//import './index.css'
import App from './App.tsx';
import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<App />
	</StrictMode>,
);

