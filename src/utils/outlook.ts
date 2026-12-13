import type { Course, StudyProgram } from '../types/study-program';
import { getPensumCourses } from './metrics';

export interface CourseOutlook {
	inProgress: Course[];
	available: Course[];
	locked: { course: Course; missing: Course[] }[];
}

const PASSED_STATUSES = new Set(['Aprobado', 'Suficiencia']);

export function buildCourseOutlook(program: StudyProgram): CourseOutlook {
	const allCourses = new Map(program.blocks.flatMap((block) => block.courses).map((course) => [course.code, course]));
	const pensum = getPensumCourses(program);

	const pending = pensum
		.filter((course) => course.status === 'Pendiente')
		.map((course) => ({
			course,
			missing: course.requisites
				.map((code) => allCourses.get(code))
				.filter((requisite): requisite is Course => !!requisite && !PASSED_STATUSES.has(requisite.status)),
		}));

	return {
		inProgress: pensum.filter((course) => course.status === 'Cursando'),
		available: pending.filter(({ missing }) => missing.length === 0).map(({ course }) => course),
		locked: pending.filter(({ missing }) => missing.length > 0),
	};
}