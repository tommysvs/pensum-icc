import { ProgressTimeline } from '../components/timeline/ProgressTimeline';
import { studyProgram } from '../data/studyProgram';
import { buildTimeline } from '../utils/timeline';

const timeline = buildTimeline(studyProgram);

export function ProgressTimelinePage() {
	return <ProgressTimeline years={timeline} />;
}