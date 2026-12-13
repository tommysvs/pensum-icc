import { useRef } from 'react';
import { useFlipAnimation } from '../../hooks/useFlipAnimation';
import { useScrolled } from '../../hooks/useScrolled';
import type { PageType } from '../../types/ui';
import { cx } from '../../utils/classNames';

const NAV_ITEMS: { page: PageType; label: string }[] = [
	{ page: 'home', label: 'Inicio' },
	{ page: 'program', label: 'Plan' },
	{ page: 'timeline', label: 'Progreso' },
];

interface HeaderProps {
	currentPage: PageType;
	onNavigate: (page: PageType) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
	const isScrolled = useScrolled(100, 16);
	const navRef = useRef<HTMLElement>(null);
	useFlipAnimation(navRef, isScrolled);

	return (
		<header className={cx(isScrolled && 'scrolled')}>
			<div className="header-container">
				<div className="header-left">
					<img src={`${import.meta.env.BASE_URL}img/logo-unicah.svg`} alt="Logo UNICAH" className="logo" />
				</div>
				<div className="header-center">
					<h1>ICC</h1>
					<p>Ingeniería en Ciencias de la Computación</p>
				</div>
				<nav ref={navRef} className="header-nav" aria-label="Navegación principal">
					{NAV_ITEMS.map(({ page, label }) => (
						<button
							key={page}
							className={cx('header-nav-tab', currentPage === page && 'active')}
							aria-current={currentPage === page ? 'page' : undefined}
							onClick={() => onNavigate(page)}
						>
							{label}
						</button>
					))}
				</nav>
			</div>
		</header>
	);
}