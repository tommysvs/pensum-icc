import { ProgramContainer } from '../components/program/ProgramContainer';
import { studyProgram } from '../data/studyProgram';

export function StudyProgramPage() {
	return <ProgramContainer program={studyProgram} />;
}