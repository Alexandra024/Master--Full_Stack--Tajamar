import { Routes, Route } from 'react-router';
import Home from './pages/Home';
import VehicleList from './pages/VehicleList';
import VehicleForm from './pages/VehicleForm';
import RepairList from './pages/RepairList';
import RepairForm from './pages/RepairForm';
import NotFound from './pages/NotFound';
import NavBar from './components/NavBar';

function App() {
	return (
		<>
			<NavBar />
			<div className="container mt-4">
				<Routes>
					{/* Página principal */}
					<Route path="/" element={<Home />} />

					{/* Rutas de vehículos */}
					<Route path="/vehicles" element={<VehicleList />} />
					<Route path="/vehicles/new" element={<VehicleForm />} />
					<Route path="/vehicles/:id/edit" element={<VehicleForm />} />

					{/* Rutas de reparaciones */}
					<Route path="/repairs" element={<RepairList />} />
					<Route path="/repairs/new" element={<RepairForm />} />
					<Route path="/repairs/:id/edit" element={<RepairForm />} />

					{/* Página 404 */}
					<Route path="*" element={<NotFound />} />
				</Routes>
			</div>
		</>
	);
}

export default App;
