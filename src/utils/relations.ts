import type { CourseRelations, CourseRelationsMap, StudyProgram } from '../types/study-program';

export function buildCourseRelations(program: StudyProgram): CourseRelationsMap {
	const relations: CourseRelationsMap = {};
	const get = (code: string): CourseRelations => (relations[code] ??= { requisites: [], openings: [] });

	for (const block of program.blocks) {
		for (const course of block.courses) {
			get(course.code).requisites = course.requisites;

			for (const requisiteCode of course.requisites) {
				get(requisiteCode).openings.push(course.code);
			}
		}
	}

	return relations;
}