type VehiclePaginationProps = {
	page: number;
	totalPages: number;
	setCurrentPage: (page: number) => void;
};

const VehiclePagination = ({
	page,
	totalPages,
	setCurrentPage,
}: VehiclePaginationProps) => {
	return (
		<nav className="mt-3" aria-label="Paginación de vehículos">
			<ul className="pagination justify-content-center mb-0">
				{/* Botón anterior */}
				<li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
					<button
						className="page-link"
						type="button"
						onClick={() => setCurrentPage(page - 1)}
						disabled={page === 1}
					>
						Anterior
					</button>
				</li>

				{/* Números de página */}
				{Array.from({ length: totalPages }, (_, index) => index + 1).map(
					(pageNumber) => (
						<li
							key={pageNumber}
							className={`page-item ${page === pageNumber ? 'active' : ''}`}
						>
							<button
								className="page-link"
								type="button"
								onClick={() => setCurrentPage(pageNumber)}
								aria-current={page === pageNumber ? 'page' : undefined}
							>
								{pageNumber}
							</button>
						</li>
					),
				)}

				{/* Botón siguiente */}
				<li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
					<button
						className="page-link"
						type="button"
						onClick={() => setCurrentPage(page + 1)}
						disabled={page === totalPages}
					>
						Siguiente
					</button>
				</li>
			</ul>
		</nav>
	);
};

export default VehiclePagination;
