import { CourseOutlookCard } from '../components/home/CourseOutlookCard';
import { HomeHero } from '../components/home/HomeHero';
import { HomeStats } from '../components/home/HomeStats';
import { PensumMap } from '../components/home/PensumMap';
import { YearChart } from '../components/home/YearChart';
import { studyProgram } from '../data/studyProgram';
import { findBestGradedCourse } from '../utils/gpa';
import { calculateProgramMetrics, getPensumBlocks } from '../utils/metrics';
import { buildCourseOutlook } from '../utils/outlook';
import { buildTimeline } from '../utils/timeline';

const metrics = calculateProgramMetrics(studyProgram);
const outlook = buildCourseOutlook(studyProgram);
const timeline = buildTimeline(studyProgram);
const bestCourse = findBestGradedCourse(studyProgram);
const pensumBlocks = getPensumBlocks(studyProgram);

export function HomePage() {
	return (
		<div className="home-wrapper">
			<HomeHero metrics={metrics} />
			<HomeStats metrics={metrics} timeline={timeline} bestCourse={bestCourse} />
			<div className="home-grid">
				<CourseOutlookCard outlook={outlook} />
				<div className="home-column">
					<PensumMap blocks={pensumBlocks} />
					<YearChart years={timeline} />
				</div>
			</div>
		</div>
	);
}