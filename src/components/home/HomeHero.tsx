import { SITE } from '../../data/site';
import type { ProgramMetrics } from '../../types/study-program';

const FIRST_NAME = SITE.author.name.split(' ')[0];
const RING = { cx: 80, cy: 80, r: 68, pathLength: 100 };

interface HomeHeroProps {
	metrics: ProgramMetrics;
}

function describeRemaining({ pensumCourses, approvedCourses, inProgressCourses }: ProgramMetrics) {
	const remaining = pensumCourses - approvedCourses;

	if (remaining <= 0) return 'Pensum completado.';

	const isSingle = remaining === 1;
	const inProgress = isSingle ? ', ya en curso' : <>, <strong>{inProgressCourses}</strong> de ellas en curso</>;

	return (
		<>
			{isSingle ? 'Falta' : 'Faltan'} <strong>{remaining}</strong> {isSingle ? 'clase' : 'clases'} para completar el
			pensum{inProgressCourses > 0 && inProgress}.
		</>
	);
}

export function HomeHero({ metrics }: HomeHeroProps) {
	return (
		<section className="home-hero">
			<div className="home-hero-text">
				<h2>Hola, {FIRST_NAME}</h2>
				<p className="home-hero-lead">{describeRemaining(metrics)}</p>
			</div>

			<div
				className="home-ring"
				role="img"
				aria-label={`${metrics.percentage}% del pensum aprobado: ${metrics.approvedCourses} de ${metrics.pensumCourses} clases`}
			>
				<svg viewBox="0 0 160 160" aria-hidden="true">
					<circle className="home-ring-track" {...RING} />
					<circle className="home-ring-fill" {...RING} strokeDasharray={100} strokeDashoffset={100 - metrics.percentage} />
				</svg>
				<div className="home-ring-label" aria-hidden="true">
					<strong>{metrics.percentage}%</strong>
					<span>
						{metrics.approvedCourses} de {metrics.pensumCourses} clases
					</span>
				</div>
			</div>
		</section>
	);
}