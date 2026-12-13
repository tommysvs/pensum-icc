import { useEffect, useLayoutEffect, useRef } from 'react';

function placeIndicator(indicator: HTMLElement) {
	const active = indicator.parentElement?.querySelector<HTMLElement>('[aria-current="page"]');
	if (!active) return;
	const { offsetWidth, offsetLeft, offsetTop, offsetHeight } = active;
	indicator.style.width = `${offsetWidth}px`;
	indicator.style.transform = `translate(${offsetLeft}px, ${offsetTop + offsetHeight}px)`;
}

export function useNavIndicator<T extends HTMLElement>(activeKey: unknown) {
	const indicatorRef = useRef<T>(null);

	useLayoutEffect(() => {
		if (indicatorRef.current) placeIndicator(indicatorRef.current);
	}, [activeKey]);

	useEffect(() => {
		const indicator = indicatorRef.current;
		const nav = indicator?.parentElement;
		if (!indicator || !nav) return;

		const frame = requestAnimationFrame(() => {
			indicator.dataset.ready = '';
		});

		const observer = new ResizeObserver(() => placeIndicator(indicator));
		observer.observe(nav);

		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
		};
	}, []);

	return indicatorRef;
}