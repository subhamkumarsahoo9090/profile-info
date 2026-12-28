'use client';

import { useEffect, useRef } from 'react';

type VantaEffect = { destroy: () => void };

export function HeroBackground() {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		let cancelled = false;
		let effect: VantaEffect | null = null;

		async function start() {
			try {
				const [THREE, vanta] = await Promise.all([
					import('three'),
					import('vanta/dist/vanta.net.min'),
				]);
				if (cancelled || !ref.current) return;
				const NET = vanta.default;
				effect = NET({
					el: ref.current,
					THREE,
					mouseControls: true,
					touchControls: true,
					gyroControls: false,
					minHeight: 200.0,
					minWidth: 200.0,
					scale: 0.8,
					scaleMobile: 0.8,
					color: 0x1fad93,
					backgroundColor: 0x0b111b,
					backgroundAlpha: 0,
					points: 10.0,
					maxDistance: 15.0,
					spacing: 20.0,
					showDots: false,
				});
			} catch (error) {
				console.warn('Hero background unavailable', error);
			}
		}

		// Wait until the page is interactive before downloading three.js.
		const hasIdle = typeof window.requestIdleCallback === 'function';
		let handle = 0;
		const schedule = () => {
			handle = hasIdle
				? window.requestIdleCallback(() => void start(), { timeout: 1500 })
				: window.setTimeout(() => void start(), 300);
		};

		if (document.readyState === 'complete') schedule();
		else window.addEventListener('load', schedule, { once: true });

		return () => {
			cancelled = true;
			window.removeEventListener('load', schedule);
			if (hasIdle) window.cancelIdleCallback(handle);
			else window.clearTimeout(handle);
			effect?.destroy();
		};
	}, []);

	return <div ref={ref} aria-hidden className="absolute inset-0 z-0 opacity-30 [mask-image:linear-gradient(to_bottom,black_50%,transparent)]" />;
}
