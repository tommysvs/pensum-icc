import { useState } from 'react';
import type { Block, Course, CourseStatus } from '../../types/study-program';

type CellState = 'approved' | 'taking' | 'pending';

const CELL_STATE: Record<CourseStatus, CellState> = {
	Aprobado: 'approved',
	Suficiencia: 'approved',
	Cursando: 'taking',
	Reprobado: 'pending',
	Pendiente: 'pending',
};

const LEGEND: { state: CellState; label: string }[] = [
	{ state: 'approved', label: 'Aprobada' },
	{ state: 'taking', label: 'Cursando' },
	{ state: 'pending', label: 'Pendiente' },
];

interface PensumMapProps {
	blocks: Block[];
}

export function PensumMap({ blocks }: PensumMapProps) {
	const [active, setActive] = useState<{ block: string; course: Course } | null>(null);

	const counts: Record<CellState, number> = { approved: 0, taking: 0, pending: 0 };
	for (const course of blocks.flatMap((block) => block.courses)) counts[CELL_STATE[course.status]]++;

	return (
		<section className="home-card pensum-map">
			<div className="home-card-header">
				<h3>Mapa del pensum</h3>
			</div>

			<div
				className="pensum-map-grid"
				role="img"
				aria-label={`Mapa del pensum: ${counts.approved} aprobadas, ${counts.taking} cursando, ${counts.pending} pendientes`}
				onMouseLeave={() => setActive(null)}
			>
				{blocks.map((block) => (
					<div key={block.name} className="pensum-map-block">
						{block.courses.map((course) => (
							<span
								key={course.code}
								className={`pensum-map-cell is-${CELL_STATE[course.status]}`}
								onMouseEnter={() => setActive({ block: block.name, course })}
							/>
						))}
						<span className="pensum-map-label">{block.name}</span>
					</div>
				))}
			</div>

			<div className="pensum-map-caption" aria-hidden="true">
				{active ? (
					<span className="pensum-map-detail">
						<span className="pensum-map-detail-title">
							<strong>{active.course.code}</strong>
							{active.course.name}
						</span>
						<em>
							Bloque {active.block} · {active.course.status}
							{active.course.grade !== undefined && ` · ${active.course.grade}%`}
						</em>
					</span>
				) : (
					LEGEND.map(({ state, label }) => (
						<span key={state} className="pensum-map-legend">
							<span className={`pensum-map-cell is-${state}`} />
							{label}
							<b>{counts[state]}</b>
						</span>
					))
				)}
			</div>
		</section>
	);
}