import { ProgressTimeline } from '../components/timeline/ProgressTimeline';
import { studyProgram } from '../data/studyProgram';
import { buildTimeline } from '../utils/timeline';

const timeline = buildTimeline(studyProgram);

export function ProgressTimelinePage() {
	return (
		<div className="page">
			<section className="page-hero">
				<h2>Progreso académico</h2>
			</section>
			<ProgressTimeline years={timeline} />
		</div>
	);
}