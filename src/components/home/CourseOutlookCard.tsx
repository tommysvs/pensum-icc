import type { Course } from '../../types/study-program';
import type { CourseOutlook } from '../../utils/outlook';

interface CourseOutlookCardProps {
	outlook: CourseOutlook;
}

interface OutlookItem {
	course: Course;
	note?: string;
}

export function CourseOutlookCard({ outlook }: CourseOutlookCardProps) {
	const groups: { title: string; tone: string; items: OutlookItem[] }[] = [
		{ title: 'Cursando', tone: 'taking', items: outlook.inProgress.map((course) => ({ course })) },
		{ title: 'Disponibles para matricular', tone: 'available', items: outlook.available.map((course) => ({ course })) },
		{
			title: 'Bloqueadas',
			tone: 'locked',
			items: outlook.locked.map(({ course, missing }) => ({
				course,
				note: `Requiere ${missing.map((requisite) => requisite.name).join(', ')}`,
			})),
		},
	].filter(({ items }) => items.length > 0);

	return (
		<section className="home-card">
			<div className="home-card-header">
				<h3>Lo que sigue</h3>
				<p>Clases en curso y las que puedes matricular según tus requisitos</p>
			</div>

			{groups.length === 0 ? (
				<p className="home-empty">No quedan clases pendientes en el pensum.</p>
			) : (
				<div className="outlook-groups">
					{groups.map(({ title, tone, items }) => (
						<div key={tone} className={`outlook-group outlook-${tone}`}>
							<h4>
								<span className="outlook-dot" aria-hidden="true" />
								{title}
								<span className="outlook-count">{items.length}</span>
							</h4>
							<ul>
								{items.map(({ course, note }) => (
									<li key={course.code} className="outlook-course">
										<span className="outlook-code">{course.code}</span>
										<span className="outlook-name">
											{course.name}
											{note && <small>{note}</small>}
										</span>
										<span className="outlook-credits">{course.credits} cr.</span>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			)}
		</section>
	);
}