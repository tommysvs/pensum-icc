import { type RefObject, useEffect, useLayoutEffect } from 'react';

function placeIndicator(nav: HTMLElement, indicator: HTMLElement) {
	const active = nav.querySelector<HTMLElement>('[aria-current="page"]');
	if (!active) return;
	indicator.style.width = `${active.offsetWidth}px`;
	indicator.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop + active.offsetHeight}px)`;
}

export function useNavIndicator(
	navRef: RefObject<HTMLElement | null>,
	indicatorRef: RefObject<HTMLElement | null>,
	activeKey: unknown,
) {
	useLayoutEffect(() => {
		if (navRef.current && indicatorRef.current) placeIndicator(navRef.current, indicatorRef.current);
	}, [navRef, indicatorRef, activeKey]);

	useEffect(() => {
		const nav = navRef.current;
		const indicator = indicatorRef.current;
		if (!nav || !indicator) return;

		const frame = requestAnimationFrame(() => {
			indicator.dataset.ready = '';
		});

		const observer = new ResizeObserver(() => placeIndicator(nav, indicator));
		observer.observe(nav);

		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
		};
	}, [navRef, indicatorRef]);
}