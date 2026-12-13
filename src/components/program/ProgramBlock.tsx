import { useState } from 'react';
import type { Block, CourseRelations } from '../../types/study-program';
import { cx } from '../../utils/classNames';
import { CourseCard } from './CourseCard';

const COLLAPSIBLE_BLOCKS = new Set(['OTR.', 'CPG.', 'SEM.']);

interface ProgramBlockProps {
	block: Block;
	highlight?: CourseRelations;
	onHoverCourse: (code: string) => void;
	onLeaveCourse: () => void;
}

export function ProgramBlock({ block, highlight, onHoverCourse, onLeaveCourse }: ProgramBlockProps) {
	const [isOpen, setIsOpen] = useState(false);
	const isCollapsible = COLLAPSIBLE_BLOCKS.has(block.name);

	return (
		<div className="block">
			<div
				className={cx('block_label', isCollapsible && 'collapsible', isOpen && 'active')}
				onClick={isCollapsible ? () => setIsOpen((prev) => !prev) : undefined}
			>
				{isCollapsible && <span className="toggle-icon">{'▶︎'}</span>}
				{block.name}
			</div>

			{(!isCollapsible || isOpen) && (
				<div className="block_courses">
					{block.courses.map((course) => (
						<CourseCard
							key={course.code}
							course={course}
							isRequisite={highlight?.requisites.includes(course.code)}
							isOpening={highlight?.openings.includes(course.code)}
							onHoverStart={onHoverCourse}
							onHoverEnd={onLeaveCourse}
						/>
					))}
				</div>
			)}
		</div>
	);
}