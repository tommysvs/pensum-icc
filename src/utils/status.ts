import type { CourseStatus } from '../types/study-program';

export const STATUS_CARD_CLASS: Record<CourseStatus, string> = {
	Aprobado: 'status-approved',
	Suficiencia: 'status-approved',
	Reprobado: 'status-failed',
	Pendiente: 'status-pending',
	Cursando: 'status-taking',
};

export const STATUS_PILL_CLASS: Record<CourseStatus, string> = {
	Aprobado: 'success',
	Suficiencia: 'success',
	Reprobado: 'failed',
	Pendiente: 'pending',
	Cursando: 'in-progress',
};

export const STATUS_LEGEND = [
	{ name: 'Aprobado', className: 'approved' },
	{ name: 'Reprobado', className: 'failed' },
	{ name: 'Cursando', className: 'taking' },
	{ name: 'Pendiente', className: 'pending' },
] as const;