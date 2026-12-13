import { ProgramContainer } from '../components/program/ProgramContainer';
import { studyProgram } from '../data/studyProgram';

export function StudyProgramPage() {
	return (
		<div className="page">
			<section className="page-hero">
				<h2>{studyProgram.title}</h2>
			</section>
			<ProgramContainer program={studyProgram} />
		</div>
	);
}