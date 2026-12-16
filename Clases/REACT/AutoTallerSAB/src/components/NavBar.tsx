import { NavLink } from 'react-router';

const NavBar = () => {
	return (
		<nav className="navbar navbar-expand navbar-dark bg-dark">
			<div className="container">
				<span className="navbar-brand">AutoTaller Pro</span>
				<div className="navbar-nav">
					<NavLink className="nav-link" to="/">
						Resumen
					</NavLink>
					<NavLink className="nav-link" to="/vehicles">
						Vehículos
					</NavLink>
					<NavLink className="nav-link" to="/repairs">
						Reparaciones
					</NavLink>
				</div>
			</div>
		</nav>
	);
};

export default NavBar;
