import { useContext } from 'react';
import { Link } from 'react-router';
import { VehicleContext } from '../context/VehicleContext';
import { RepairContext } from '../context/RepairContext';

const Home = () => {
	const { vehicles } = useContext(VehicleContext);
	const { repairs } = useContext(RepairContext);

	// Contar las reparaciones pendientes o en progreso
	const activeRepairs = repairs.filter(
		(r) => r.status === 'PENDING' || r.status === 'IN_PROGRESS',
	).length;

	return (
		<div>
			<h2 className="mb-4">Resumen del taller</h2>

			<div className="row mb-4">
				{/* Tarjeta de vehículos */}
				<div className="col-md-6 mb-3">
					<div className="card">
						<div className="card-body text-center">
							<h5 className="card-title">Total de vehículos</h5>
							<h2>{vehicles.length}</h2>
							<Link to="/vehicles" className="btn btn-primary">
								Ver vehículos
							</Link>
						</div>
					</div>
				</div>

				{/* Tarjeta de reparaciones activas */}
				<div className="col-md-6 mb-3">
					<div className="card">
						<div className="card-body text-center">
							<h5 className="card-title">Reparaciones activas</h5>
							<h2>{activeRepairs}</h2>
							<Link to="/repairs" className="btn btn-primary">
								Ver reparaciones
							</Link>
						</div>
					</div>
				</div>
			</div>

			{/* Acceso rápido para registrar una reparación */}
			<div className="text-center">
				<Link to="/repairs/new" className="btn btn-success">
					+ Nueva reparación
				</Link>
			</div>
		</div>
	);
};

export default Home;
