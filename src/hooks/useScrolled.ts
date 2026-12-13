import { useEffect, useState } from 'react';

export function useScrolled(enterOffset: number, exitOffset: number) {
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			const y = window.scrollY;
			setIsScrolled((prev) => (prev ? y > exitOffset : y > enterOffset));
		};

		handleScroll();
		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	}, [enterOffset, exitOffset]);

	return isScrolled;
}