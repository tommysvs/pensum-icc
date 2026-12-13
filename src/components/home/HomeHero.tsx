import { SITE } from '../../data/site';
import type { ProgramMetrics } from '../../types/study-program';

const FIRST_NAME = SITE.author.name.split(' ')[0];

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
			<h2>Hola, {FIRST_NAME}</h2>
			<p className="home-hero-lead">{describeRemaining(metrics)}</p>
		</section>
	);
}