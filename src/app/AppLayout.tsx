import type { ReactNode } from 'react';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { ThemeToggle } from '../components/layout/ThemeToggle';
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
			<Header currentPage={currentPage} onNavigate={onNavigate} />
			<main className="app-layout-main">
				{currentPage !== 'home' && <ProfileSidebar metrics={metrics} />}
				<div className="app-layout-content">{children}</div>
			</main>
			<Footer />
			<ThemeToggle isDarkMode={isDarkMode} onToggle={toggleTheme} />
		</div>
	);
}