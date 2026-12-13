import { type RefObject, useEffect, useLayoutEffect, useRef } from 'react';

interface Position {
	x: number;
	y: number;
}

const readPosition = (element: HTMLElement): Position => ({ x: element.offsetLeft, y: element.offsetTop });

export function useFlipAnimation(ref: RefObject<HTMLElement | null>, trigger: unknown, duration = 350) {
	const lastPosition = useRef<Position | null>(null);

	useLayoutEffect(() => {
		const element = ref.current;
		if (!element) return;

		const previous = lastPosition.current;
		const next = readPosition(element);
		lastPosition.current = next;

		if (!previous || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const dx = previous.x - next.x;
		const dy = previous.y - next.y;
		if (!dx && !dy) return;

		element.getAnimations().forEach((animation) => animation.cancel());
		element.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], {
			duration,
			easing: 'cubic-bezier(0.2, 0, 0, 1)',
		});
	}, [ref, trigger, duration]);

	useEffect(() => {
		const element = ref.current;
		if (!element) return;

		const handleResize = () => {
			lastPosition.current = readPosition(element);
		};

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, [ref]);
}