import { SITE } from '../../data/site';
import type { ProgramMetrics } from '../../types/study-program';

interface ProfileSidebarProps {
	metrics: ProgramMetrics;
	firstYear?: number;
	lastPeriod?: string;
}

export function ProfileSidebar({ metrics, firstYear, lastPeriod }: ProfileSidebarProps) {
	const { pensumCourses, approvedCourses, inProgressCourses, remainingCourses, percentage, gpaGeneral } = metrics;

	const statuses = [
		{ key: 'approved', label: 'Aprobadas', count: approvedCourses, value: `${approvedCourses} / ${pensumCourses}` },
		{ key: 'taking', label: 'Cursando', count: inProgressCourses, value: inProgressCourses },
		{ key: 'pending', label: 'Pendientes', count: remainingCourses, value: remainingCourses },
	];

	return (
		<aside className="profile-sidebar">
			<div className="profile-head">
				<img className="profile-avatar" src={`${import.meta.env.BASE_URL}img/pp.bmp`} alt={`Foto de ${SITE.author.name}`} />
				<div>
					<h2 className="profile-name">{SITE.author.name}</h2>
					{firstYear && <p className="profile-meta">Ingreso {firstYear}</p>}
				</div>
			</div>

			<section className="profile-section" aria-label="Avance del pensum">
				<div className="profile-progress-head">
					<span>Pensum</span>
					<strong>{percentage}%</strong>
				</div>
				<div
					className="profile-bar"
					role="img"
					aria-label={`${approvedCourses} aprobadas, ${inProgressCourses} cursando y ${remainingCourses} pendientes de ${pensumCourses} clases`}
				>
					{statuses.map(({ key, count }) => count > 0 && <span key={key} className={`profile-${key}`} style={{ flexGrow: count }} />)}
				</div>

				<dl className="profile-stats">
					{statuses.map(({ key, label, value }) => (
						<div key={key} className="profile-stat">
							<dt>
								<i className={`profile-dot profile-${key}`} aria-hidden="true" />
								{label}
							</dt>
							<dd>{value}</dd>
						</div>
					))}
					<div className="profile-stat profile-stat-gpa">
						<dt>Promedio</dt>
						<dd>{gpaGeneral}%</dd>
					</div>
				</dl>
			</section>

			{lastPeriod && (
				<section className="profile-section">
					<dl className="profile-stats">
						<div className="profile-stat">
							<dt>Último periodo</dt>
							<dd>{lastPeriod}</dd>
						</div>
					</dl>
				</section>
			)}
		</aside>
	);
}