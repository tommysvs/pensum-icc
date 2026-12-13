import type { Course, StudyProgram } from '../types/study-program';
import { average, countsTowardGpa } from './gpa';

export interface TimelineStats {
	approved: number;
	failed: number;
	avgGrade: number;
	totalCredits: number;
}

export interface PeriodData extends TimelineStats {
	period: string;
	courses: Course[];
}

export interface YearData extends TimelineStats {
	year: number;
	periods: PeriodData[];
}

const PERIOD_ORDER: Record<string, number> = { I: 1, II: 2, III: 3 };

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

function getStats(courses: Course[], gpaCourseCodes: Set<string>): TimelineStats {
	const gpaGrades = courses
		.filter((course) => gpaCourseCodes.has(course.code))
		.map((course) => course.grade)
		.filter((grade): grade is number => typeof grade === 'number');

	return {
		approved: courses.filter((course) => course.status === 'Aprobado').length,
		failed: courses.filter((course) => course.status === 'Reprobado').length,
		avgGrade: Math.round(average(gpaGrades)),
		totalCredits: sum(courses.filter((course) => course.status !== 'Suficiencia').map((course) => course.credits)),
	};
}

export function buildTimeline(program: StudyProgram): YearData[] {
	const gpaCourseCodes = new Set(
		program.blocks
			.filter((block) => countsTowardGpa(block.name))
			.flatMap((block) => block.courses.map((course) => course.code)),
	);

	const periods = new Map<string, { year: number; period: string; courses: Course[] }>();

	const addToPeriod = (course: Course, year?: number, period?: string) => {
		if (!year || !period) return;

		const key = `${year}-${period}`;
		const entry = periods.get(key) ?? { year, period, courses: [] };
		periods.set(key, entry);
		entry.courses.push(course);
	};

	for (const course of program.blocks.flatMap((block) => block.courses)) {
		addToPeriod(course, course.year, course.period);

		for (const attempt of course.gradeHistory ?? []) {
			addToPeriod(
				{ ...course, status: attempt.status ?? course.status, grade: attempt.grade ?? course.grade },
				attempt.year,
				attempt.period,
			);
		}
	}

	const years = new Map<number, PeriodData[]>();

	[...periods.values()]
		.sort((a, b) => a.year - b.year || (PERIOD_ORDER[a.period] ?? 0) - (PERIOD_ORDER[b.period] ?? 0))
		.forEach(({ year, period, courses }) => {
			const yearPeriods = years.get(year) ?? [];
			years.set(year, yearPeriods);
			yearPeriods.push({ period, courses, ...getStats(courses, gpaCourseCodes) });
		});

	return [...years].map(([year, yearPeriods]) => ({
		year,
		periods: yearPeriods,
		...getStats(yearPeriods.flatMap((p) => p.courses), gpaCourseCodes),
	}));
}