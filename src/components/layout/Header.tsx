import type { PageType } from '../../types/ui';

interface HeaderProps {
	currentPage: PageType;
	onNavigate: (page: PageType) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
	return (
		<header>
			<div className="header-container">
				<div className="header-left">
					<img src={`${import.meta.env.BASE_URL}img/logo-unicah.svg`} alt="Logo UNICAH" className="logo" />
				</div>
				<div className="header-center">
					<h1>ICC</h1>
					<p>Ingeniería en Ciencias de la Computación</p>
				</div>
				<div className="header-right">
					{currentPage !== 'home' && (
						<button className="header-back-button" onClick={() => onNavigate('home')}>
							Regresar
						</button>
					)}
				</div>
			</div>
		</header>
	);
}