import type { PageType } from '../types/ui';

const MENU_ITEMS: { page: PageType; title: string; description: string }[] = [
	{ page: 'program', title: 'Plan de estudio', description: 'Ve todos los cursos de tu carrera' },
	{ page: 'timeline', title: 'Progreso académico', description: 'Revisa tu progreso año a año' },
];

interface HomePageProps {
	onNavigate: (page: PageType) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
	return (
		<div className="home-wrapper">
			<section className="home-section">
				<h2>Bienvenido</h2>
				<p>Selecciona una opción para comenzar</p>

				<div className="menu-cards">
					{MENU_ITEMS.map(({ page, title, description }) => (
						<button key={page} onClick={() => onNavigate(page)} className="menu-card-button">
							<h3>{title}</h3>
							<p>{description}</p>
						</button>
					))}
				</div>
			</section>
		</div>
	);
}