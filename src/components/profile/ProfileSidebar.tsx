import type { ProgramMetrics } from '../../types/study-program';

interface ProfileSidebarProps {
	metrics: ProgramMetrics;
}

export function ProfileSidebar({ metrics }: ProfileSidebarProps) {
	const badges = [
		{ className: 'badge-approved', count: metrics.approvedCourses, label: 'Aprobadas' },
		{ className: 'badge-remaining', count: metrics.remainingCourses, label: 'Restantes' },
		{ className: 'badge-in-progress', count: metrics.inProgressCourses, label: 'Cursando' },
		{ className: 'badge-total', count: metrics.totalCourses, label: 'Avanzadas' },
	];

	return (
		<div className="sidebar-wrapper">
			<aside className="profile-sidebar">
				<div className="profile-card">
					<div className="profile-avatar">
						<img src={`${import.meta.env.BASE_URL}img/pp.bmp`} alt="Tommy Vega Profile Picture" />
					</div>
					<h2 className="profile-name">Tommy Vega</h2>
					<p className="profile-title">Estudiante</p>

					<div className="profile-progress">
						<div className="progress-label">
							<span>Progreso</span>
							<span>{metrics.percentage}%</span>
						</div>
						<div className="progress-bar">
							<div className="progress-fill" style={{ width: `${metrics.percentage}%` }} />
						</div>
					</div>

					<div className="gpa-section">
						<div className="gpa-item">
							<span className="gpa-label">Promedio académico</span>
							<span className="gpa-value">{metrics.gpaGeneral}%</span>
						</div>
					</div>
				</div>

				<div className="profile-badges-wrapper">
					<p className="profile-badges-note">El pensum completo contempla 60 clases.</p>
					<div className="profile-badges">
						{badges.map(({ className, count, label }) => (
							<div key={className} className={`badge ${className}`}>
								<strong>{count}</strong>
								{label}
							</div>
						))}
					</div>
				</div>
			</aside>
		</div>
	);
}