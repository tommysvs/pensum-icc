import type { ProgramMetrics, StudyProgram } from '../types/study-program';
import { calculateGeneralGpa } from './gpa';

const BLOCKS_EXCLUDED_FROM_PENSUM = new Set(['OTR.', 'CPG.', 'SEM.', 'XIII']);

export function getPensumBlocks(program: StudyProgram) {
	return program.blocks.filter((block) => !BLOCKS_EXCLUDED_FROM_PENSUM.has(block.name));
}

export function getPensumCourses(program: StudyProgram) {
	return getPensumBlocks(program).flatMap((block) => block.courses);
}

export function calculateProgramMetrics(program: StudyProgram): ProgramMetrics {
	const pensum = getPensumCourses(program);

	const approvedCourses = pensum.filter((course) => course.status === 'Aprobado').length;
	const inProgressCourses = pensum.filter((course) => course.status === 'Cursando').length;
	const totalCourses = approvedCourses + inProgressCourses;

	return {
		totalCourses,
		pensumCourses: pensum.length,
		approvedCourses,
		inProgressCourses,
		remainingCourses: pensum.length - totalCourses,
		percentage: pensum.length === 0 ? 0 : Math.round((approvedCourses / pensum.length) * 100),
		gpaGeneral: calculateGeneralGpa(program),
	};
}