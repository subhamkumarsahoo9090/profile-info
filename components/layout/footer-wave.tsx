'use client';

import { useEffect, useRef } from 'react';

const TEAL = '31, 173, 147';
const VIOLET = '122, 81, 205';
const AMBER = '246, 183, 81';

const layers = [
	{ color: TEAL, amp: 0.9, freq: 2.2, speed: 1.6, phase: 0, width: 2.2 },
	{ color: VIOLET, amp: 0.75, freq: 3.1, speed: -1.9, phase: 1.7, width: 1.8 },
	{ color: AMBER, amp: 0.5, freq: 4.3, speed: 2.4, phase: 3.1, width: 1.3 },
	{ color: TEAL, amp: 0.45, freq: 5.6, speed: -2.8, phase: 4.4, width: 1 },
];

export function FooterWave() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext('2d');
		if (!canvas || !ctx) return;

		const footerColor = getComputedStyle(canvas).color;
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		let width = 0;
		let height = 0;
		let frame = 0;
		let visible = false;

		const draw = (time: number) => {
			const t = time / 1000;
			const base = height * 0.55;
			const reach = height * 0.5;
			// Slow pulse that mimics the beat of a track.
			const beat = 0.72 + 0.28 * Math.pow(Math.abs(Math.sin(t * 2.1)), 3);
			const envelope = (x: number) => {
				const u = x / width;
				const edge = Math.min(1, u * 6, (1 - u) * 6);
				const swell = 0.45 + 0.55 * Math.abs(Math.sin(u * Math.PI * 2.5 + t * 0.7));
				return edge * swell * beat;
			};

			ctx.clearRect(0, 0, width, height);

			const gradient = ctx.createLinearGradient(0, 0, width, 0);
			gradient.addColorStop(0, `rgb(${TEAL})`);
			gradient.addColorStop(0.5, `rgb(${VIOLET})`);
			gradient.addColorStop(1, `rgb(${AMBER})`);

			// Footer-colored wave that forms the top edge of the footer.
			ctx.beginPath();
			ctx.moveTo(0, height + 1);
			for (let x = 0; x <= width + 8; x += 8) {
				const u = x / width;
				const y =
					base +
					height * 0.14 +
					Math.sin(u * Math.PI * 4 + t * 0.9) * height * 0.06 +
					Math.sin(u * Math.PI * 9 - t * 1.3) * height * 0.025;
				ctx.lineTo(x, y);
			}
			ctx.lineTo(width, height + 1);
			ctx.closePath();
			ctx.fillStyle = footerColor;
			ctx.fill();

			// Equalizer bars.
			const step = width < 640 ? 7 : 9;
			const barWidth = width < 640 ? 2.5 : 3;
			ctx.fillStyle = gradient;
			ctx.globalAlpha = 0.4;
			for (let x = 0, i = 0; x < width; x += step, i++) {
				const noise =
					0.5 +
					0.3 * Math.sin(i * 0.37 + t * 4.2) +
					0.2 * Math.sin(i * 1.13 - t * 6.1 + i * 0.05);
				const h = Math.max(1.5, reach * 0.85 * envelope(x) * Math.max(0.08, noise));
				ctx.beginPath();
				if (ctx.roundRect) ctx.roundRect(x, base - h, barWidth, h * 1.6, barWidth / 2);
				else ctx.rect(x, base - h, barWidth, h * 1.6);
				ctx.fill();
			}
			ctx.globalAlpha = 1;

			// Layered audio waveforms.
			ctx.globalCompositeOperation = 'lighter';
			ctx.lineCap = 'round';
			ctx.lineJoin = 'round';
			for (const layer of layers) {
				ctx.beginPath();
				for (let x = 0; x <= width + 4; x += 4) {
					const u = x / width;
					const wave =
						Math.sin(u * Math.PI * 2 * layer.freq + t * layer.speed + layer.phase) * 0.7 +
						Math.sin(u * Math.PI * 2 * layer.freq * 2.3 - t * layer.speed * 1.4 + layer.phase) * 0.3;
					const y = base + wave * reach * layer.amp * envelope(x);
					if (x === 0) ctx.moveTo(x, y);
					else ctx.lineTo(x, y);
				}
				ctx.strokeStyle = `rgba(${layer.color}, 0.18)`;
				ctx.lineWidth = layer.width * 4;
				ctx.stroke();
				ctx.strokeStyle = `rgba(${layer.color}, 0.9)`;
				ctx.lineWidth = layer.width;
				ctx.stroke();
			}
			ctx.globalCompositeOperation = 'source-over';
		};

		const loop = (time: number) => {
			draw(time);
			frame = requestAnimationFrame(loop);
		};

		const update = () => {
			cancelAnimationFrame(frame);
			frame = 0;
			if (visible && !reduceMotion.matches) frame = requestAnimationFrame(loop);
			else draw(1200);
		};

		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			width = Math.max(1, rect.width);
			height = Math.max(1, rect.height);
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			draw(reduceMotion.matches ? 1200 : performance.now());
		};

		const resizeObserver = new ResizeObserver(resize);
		resizeObserver.observe(canvas);
		const intersectionObserver = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			update();
		});
		intersectionObserver.observe(canvas);
		reduceMotion.addEventListener('change', update);
		resize();

		return () => {
			cancelAnimationFrame(frame);
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			reduceMotion.removeEventListener('change', update);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden
			className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-16 w-full text-card md:h-24"
		/>
	);
}
