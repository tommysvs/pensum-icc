import type { Course } from '../../types/study-program';
import { cx } from '../../utils/classNames';
import { STATUS_CARD_CLASS } from '../../utils/status';

interface CourseCardProps {
	course: Course;
	isRequisite?: boolean;
	isOpening?: boolean;
	onHoverStart: (code: string) => void;
	onHoverEnd: () => void;
}

export function CourseCard({ course, isRequisite, isOpening, onHoverStart, onHoverEnd }: CourseCardProps) {
	const yearLabel = course.year !== undefined ? `${course.year}${course.period ? `-${course.period}` : ''}` : undefined;

	return (
		<div
			className={cx('blockClass', STATUS_CARD_CLASS[course.status], isRequisite && 'class_requisite', isOpening && 'class_opening')}
			onMouseEnter={() => onHoverStart(course.code)}
			onMouseLeave={onHoverEnd}
		>
			<div className="course-header">
				<span>{course.code}</span>
				<span>{course.credits}</span>
			</div>

			<span className="course-name">{course.name}</span>

			{(course.grade !== undefined || yearLabel !== undefined) && (
				<div className="course-info-container">
					{course.grade !== undefined && <div className="course-grade">{course.grade}%</div>}
					{yearLabel !== undefined && <div className="course-year">{yearLabel}</div>}
				</div>
			)}
		</div>
	);
}