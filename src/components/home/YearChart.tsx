import type { YearData } from '../../utils/timeline';

const GRID_LINES = [100, 75, 50, 25, 0];

interface YearChartProps {
	years: YearData[];
}

export function YearChart({ years }: YearChartProps) {
	const bestGrade = Math.max(...years.map((year) => year.avgGrade));

	return (
		<section className="home-card">
			<div className="home-card-header">
				<h3>Promedio por año</h3>
				<p>Nota promedio de las clases que cuentan para el índice</p>
			</div>

			{years.length === 0 ? (
				<p className="home-empty">Aún no hay calificaciones registradas.</p>
			) : (
				<div className="year-chart">
					<div className="year-chart-plot">
						{GRID_LINES.map((value) => (
							<span
								key={value}
								className="year-chart-grid"
								data-value={value}
								style={{ bottom: `${value}%` }}
								aria-hidden="true"
							/>
						))}

						<ul className="year-chart-bars">
							{years.map((year) => (
								<li
									key={year.year}
									className="year-chart-column"
									tabIndex={0}
									aria-label={`${year.year}: promedio ${year.avgGrade}%, ${year.approved} aprobadas, ${year.failed} reprobadas`}
								>
									<div className="year-chart-bar" style={{ height: `${year.avgGrade}%` }}>
										{year.avgGrade === bestGrade && <span className="year-chart-value">{year.avgGrade}%</span>}
										<div className="year-chart-tooltip" role="tooltip">
											<strong>{year.year}</strong>
											<span>Promedio {year.avgGrade}%</span>
											<span>
												{year.approved} aprobadas · {year.failed} reprobadas
											</span>
										</div>
									</div>
								</li>
							))}
						</ul>
					</div>

					<ul className="year-chart-labels" aria-hidden="true">
						{years.map((year) => (
							<li key={year.year}>{year.year}</li>
						))}
					</ul>
				</div>
			)}
		</section>
	);
}