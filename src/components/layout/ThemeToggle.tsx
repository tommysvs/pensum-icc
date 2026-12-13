interface ThemeToggleProps {
	isDarkMode: boolean;
	onToggle: () => void;
}

export function ThemeToggle({ isDarkMode, onToggle }: ThemeToggleProps) {
	return (
		<label className="dark-mode-switch">
			<input type="checkbox" aria-label="Modo oscuro" checked={isDarkMode} onChange={onToggle} />
			<span className="slider">
				<svg className="icon sun" viewBox="0 0 24 24" aria-hidden="true">
					<circle cx="12" cy="12" r="5" fill="currentColor" />
					<path
						d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
					/>
				</svg>
				<svg className="icon moon" viewBox="0 0 24 24" aria-hidden="true">
					<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="currentColor" />
				</svg>
			</span>
		</label>
	);
}