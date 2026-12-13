import type { YearData } from '../../utils/timeline';
import { CourseItem } from './CourseItem';
import { TimelineRow } from './TimelineRow';

interface ProgressTimelineProps {
	years: YearData[];
}

export function ProgressTimeline({ years }: ProgressTimelineProps) {
	return (
		<section className="timeline-section">
			<h3>Progreso académico</h3>

			{years.length === 0 ? (
				<p>No hay datos de progreso disponibles</p>
			) : (
				<div className="timeline-container">
					{years.map((year) => (
						<TimelineRow key={year.year} variant="year" title={year.year} stats={year}>
							<div className="periods-container">
								{year.periods.map((period) => (
									<TimelineRow key={period.period} variant="period" title={`${period.period} Período`} stats={period}>
										<div className="courses-list">
											{period.courses.map((course) => (
												<CourseItem key={course.code} course={course} />
											))}
										</div>
									</TimelineRow>
								))}
							</div>
						</TimelineRow>
					))}
				</div>
			)}
		</section>
	);
}