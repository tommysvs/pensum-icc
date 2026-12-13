import type { ProgramMetrics } from '../../types/study-program';
import type { YearData } from '../../utils/timeline';

interface HomeStatsProps {
	metrics: ProgramMetrics;
	timeline: YearData[];
}

export function HomeStats({ metrics, timeline }: HomeStatsProps) {
	const periodCount = timeline.reduce((total, year) => total + year.periods.length, 0);
	const bestYear = timeline.reduce<YearData | undefined>(
		(best, year) => (!best || year.avgGrade > best.avgGrade ? year : best),
		undefined,
	);

	const stats = [
		{ label: 'Promedio académico', value: `${metrics.gpaGeneral}%`, hint: 'Índice general acumulado' },
		{
			label: 'Avance de carrera',
			value: `${metrics.percentage}%`,
			hint: `${metrics.approvedCourses} de ${metrics.pensumCourses} clases aprobadas`,
		},
		{ label: 'Periodos cursados', value: periodCount, hint: `A lo largo de ${timeline.length} años` },
		{
			label: 'Mejor año',
			value: bestYear?.year ?? '—',
			hint: bestYear ? `Promedio de ${bestYear.avgGrade}%` : 'Sin datos todavía',
		},
	];

	return (
		<section className="home-stats" aria-label="Resumen académico">
			{stats.map(({ label, value, hint }) => (
				<div key={label} className="home-stat">
					<span className="home-stat-label">{label}</span>
					<strong className="home-stat-value">{value}</strong>
					<span className="home-stat-hint">{hint}</span>
				</div>
			))}
		</section>
	);
}