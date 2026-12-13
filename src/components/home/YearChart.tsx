import type { YearData } from '../../utils/timeline';

const GRID_STEPS = 4;

interface YearChartProps {
	years: YearData[];
}

export function YearChart({ years }: YearChartProps) {
	const step = Math.max(1, Math.ceil(Math.max(...years.map((year) => year.approved)) / GRID_STEPS));
	const toPercent = (value: number) => `${(value / (step * GRID_STEPS)) * 100}%`;
	const gridLines = Array.from({ length: GRID_STEPS + 1 }, (_, index) => (GRID_STEPS - index) * step);

	return (
		<section className="home-card">
			<div className="home-card-header">
				<h3>Clases aprobadas por año</h3>
			</div>

			{years.length === 0 ? (
				<p className="home-empty">Aún no hay calificaciones registradas.</p>
			) : (
				<div className="year-chart">
					<div className="year-chart-plot">
						{gridLines.map((value) => (
							<span
								key={value}
								className="year-chart-grid"
								data-value={value}
								style={{ bottom: toPercent(value) }}
								aria-hidden="true"
							/>
						))}

						<ul className="year-chart-bars">
							{years.map((year) => (
								<li
									key={year.year}
									className="year-chart-column"
									tabIndex={0}
									aria-label={`${year.year}: ${year.approved} aprobadas, ${year.failed} reprobadas, promedio ${year.avgGrade}%`}
								>
									<div className="year-chart-bar" style={{ height: toPercent(year.approved) }}>
										<span className="year-chart-value">{year.approved}</span>
										<div className="year-chart-tooltip" role="tooltip">
											<strong>{year.year}</strong>
											<span>
												{year.approved} aprobadas · {year.failed} reprobadas
											</span>
											<span>Promedio {year.avgGrade}%</span>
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