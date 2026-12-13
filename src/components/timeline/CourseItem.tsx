import type { Course } from '../../types/study-program';
import { STATUS_PILL_CLASS } from '../../utils/status';

interface CourseItemProps {
	course: Course;
}

export function CourseItem({ course }: CourseItemProps) {
	return (
		<div className="course-item">
			<div className="course-info">
				<span className="course-code">{course.code}</span>
				<span className="course-name">{course.name}</span>
			</div>
			<div className="course-stats">
				<span className={STATUS_PILL_CLASS[course.status]}>{course.status}</span>
				{course.grade !== undefined && <span className="grade">{course.grade}%</span>}
				<span className="credits">{course.credits} crédito(s)</span>
			</div>
		</div>
	);
}