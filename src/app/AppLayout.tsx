import type { ReactNode } from 'react';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { ProfileSidebar } from '../components/profile/ProfileSidebar';
import { studyProgram } from '../data/studyProgram';
import { useTheme } from '../hooks/useTheme';
import type { PageType } from '../types/ui';
import { calculateProgramMetrics } from '../utils/metrics';

const metrics = calculateProgramMetrics(studyProgram);

interface AppLayoutProps {
	children: ReactNode;
	currentPage: PageType;
	onNavigate: (page: PageType) => void;
}

export function AppLayout({ children, currentPage, onNavigate }: AppLayoutProps) {
	const { isDarkMode, toggleTheme } = useTheme();

	return (
		<div className="app-wrapper">
			<Header
				currentPage={currentPage}
				onNavigate={onNavigate}
				progress={metrics.percentage}
				isDarkMode={isDarkMode}
				onToggleTheme={toggleTheme}
			/>
			<main className="app-layout-main">
				{currentPage !== 'home' && <ProfileSidebar metrics={metrics} />}
				<div className="app-layout-content">{children}</div>
			</main>
			<Footer />
		</div>
	);
}