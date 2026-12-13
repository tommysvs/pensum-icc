import type { Course, StudyProgram } from '../types/study-program';

const BLOCKS_EXCLUDED_FROM_GPA = new Set(['XIII', 'CPG.', 'SEM.']);

export function countsTowardGpa(blockName: string): boolean {
	return !BLOCKS_EXCLUDED_FROM_GPA.has(blockName);
}

export function average(values: number[]): number {
	return values.length === 0 ? 0 : values.reduce((sum, value) => sum + value, 0) / values.length;
}

function collectCourseGrades(course: Course): number[] {
	return [course.grade, ...(course.gradeHistory ?? []).map((attempt) => attempt.grade)].filter(
		(grade): grade is number => typeof grade === 'number',
	);
}

export function calculateGeneralGpa(program: StudyProgram): string {
	const grades = program.blocks
		.filter((block) => countsTowardGpa(block.name))
		.flatMap((block) => block.courses.flatMap(collectCourseGrades));

	return average(grades).toFixed(2);
}