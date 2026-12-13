import { useEffect, useRef, useState } from 'react';
import { useNavIndicator } from '../../hooks/useNavIndicator';
import type { PageType } from '../../types/ui';
import { cx } from '../../utils/classNames';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS: { page: PageType; label: string }[] = [
	{ page: 'home', label: 'Inicio' },
	{ page: 'program', label: 'Plan' },
	{ page: 'timeline', label: 'Progreso' },
];

interface HeaderProps {
	currentPage: PageType;
	onNavigate: (page: PageType) => void;
	progress: number;
	isDarkMode: boolean;
	onToggleTheme: () => void;
}

export function Header({ currentPage, onNavigate, progress, isDarkMode, onToggleTheme }: HeaderProps) {
	const [isOpen, setIsOpen] = useState(false);
	const headerRef = useRef<HTMLElement>(null);
	const menuButtonRef = useRef<HTMLButtonElement>(null);
	const navRef = useRef<HTMLElement>(null);
	const indicatorRef = useRef<HTMLSpanElement>(null);
	useNavIndicator(navRef, indicatorRef, currentPage);

	useEffect(() => {
		if (!isOpen) return;

		const handlePointerDown = (event: PointerEvent) => {
			if (!headerRef.current?.contains(event.target as Node)) setIsOpen(false);
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			setIsOpen(false);
			menuButtonRef.current?.focus();
		};

		document.addEventListener('pointerdown', handlePointerDown);
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('pointerdown', handlePointerDown);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [isOpen]);

	const handleNavigate = (page: PageType) => {
		setIsOpen(false);
		onNavigate(page);
	};

	return (
		<header ref={headerRef} className={cx(isOpen && 'menu-open')}>
			<div className="header-container">
				<div className="header-left">
					<img src={`${import.meta.env.BASE_URL}img/logo-unicah.svg`} alt="Logo UNICAH" className="logo" />
				</div>
				<div className="header-center">
					<h1>ICC</h1>
					<p>Ingeniería en Ciencias de la Computación</p>
				</div>
				<button
					ref={menuButtonRef}
					type="button"
					className="header-menu-button"
					aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
					aria-expanded={isOpen}
					aria-controls="header-menu"
					onClick={() => setIsOpen((prev) => !prev)}
				>
					<span className="header-menu-icon" aria-hidden="true" />
				</button>
				<div id="header-menu" className="header-menu">
					<nav ref={navRef} className="header-nav" aria-label="Navegación principal">
						<span ref={indicatorRef} className="header-nav-indicator" aria-hidden="true" />
						{NAV_ITEMS.map(({ page, label }) => (
							<button
								key={page}
								className={cx('header-nav-tab', currentPage === page && 'active')}
								aria-current={currentPage === page ? 'page' : undefined}
								onClick={() => handleNavigate(page)}
							>
								{label}
							</button>
						))}
					</nav>
					<ThemeToggle isDarkMode={isDarkMode} onToggle={onToggleTheme} />
				</div>
			</div>
			<div
				className="header-progress"
				role="progressbar"
				aria-label="Avance del plan de estudio"
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={progress}
				title={`${progress}% del plan aprobado`}
			>
				<div className="header-progress-fill" style={{ width: `${progress}%` }} />
			</div>
		</header>
	);
}