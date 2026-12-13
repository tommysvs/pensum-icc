import { useState } from 'react';
import { HomePage } from '../pages/HomePage';
import { ProgressTimelinePage } from '../pages/ProgressTimelinePage';
import { StudyProgramPage } from '../pages/StudyProgramPage';
import type { PageType } from '../types/ui';
import { AppLayout } from './AppLayout';

function App() {
	const [currentPage, setCurrentPage] = useState<PageType>('home');

	const renderPage = () => {
		switch (currentPage) {
			case 'timeline':
				return <ProgressTimelinePage />;
			case 'program':
				return <StudyProgramPage />;
			default:
				return <HomePage onNavigate={setCurrentPage} />;
		}
	};

	return (
		<AppLayout currentPage={currentPage} onNavigate={setCurrentPage}>
			{renderPage()}
		</AppLayout>
	);
}

export default App;