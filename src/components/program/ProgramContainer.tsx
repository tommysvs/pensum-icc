import { useMemo, useState } from 'react';
import type { StudyProgram } from '../../types/study-program';
import { buildCourseRelations } from '../../utils/relations';
import { ProgramBlock } from './ProgramBlock';
import { StatusLegend } from './StatusLegend';

interface ProgramContainerProps {
	program: StudyProgram;
}

export function ProgramContainer({ program }: ProgramContainerProps) {
	const [hoveredCourseCode, setHoveredCourseCode] = useState<string | null>(null);
	const relations = useMemo(() => buildCourseRelations(program), [program]);
	const highlight = hoveredCourseCode ? relations[hoveredCourseCode] : undefined;

	return (
		<section className="program-container">
			<h3>{program.title}</h3>
			<StatusLegend />

			{program.blocks.map((block) => (
				<ProgramBlock
					key={block.name}
					block={block}
					highlight={highlight}
					onHoverCourse={setHoveredCourseCode}
					onLeaveCourse={() => setHoveredCourseCode(null)}
				/>
			))}
		</section>
	);
}