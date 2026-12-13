import { useState, type ReactNode } from 'react';
import { cx } from '../../utils/classNames';
import type { TimelineStats } from '../../utils/timeline';

interface TimelineRowProps {
	variant: 'year' | 'period';
	title: ReactNode;
	stats: TimelineStats;
	children: ReactNode;
}

export function TimelineRow({ variant, title, stats, children }: TimelineRowProps) {
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<div className={`timeline-${variant}`}>
			<button className={cx(`${variant}-header`, isExpanded && 'expanded')} onClick={() => setIsExpanded((prev) => !prev)}>
				<span className="expand-icon">{'▶︎'}</span>
				<span className={`${variant}-title`}>{title}</span>
				<div className={`${variant}-stats`}>
					<span className="success">Aprobadas: {stats.approved}</span>
					<span className="failed">Reprobadas: {stats.failed}</span>
					<span className="grade">{stats.avgGrade}%</span>
					<span className="credits">{stats.totalCredits} crédito(s)</span>
				</div>
			</button>

			{isExpanded && children}
		</div>
	);
}