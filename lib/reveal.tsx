import { createElement, type CSSProperties, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// CSS-driven stand-in for the entrance animations, so content appears without waiting for JavaScript.
export type Variants = {
	effect?: 'up' | 'down' | 'left' | 'right' | 'scale';
	delay?: number;
};

function scaleDelay(delay: number) {
	return Math.min(delay * 0.4, 0.4);
}

export const fadeIn = (
	direction: 'up' | 'down' | 'left' | 'right' = 'up',
	delay: number = 0
): Variants => ({ effect: direction, delay: scaleDelay(delay) });

export const fadeInScale = (delay: number = 0): Variants => ({
	effect: 'scale',
	delay: scaleDelay(delay),
});

export const staggerContainer = (): Variants => ({});

type MotionProps = HTMLAttributes<HTMLElement> & {
	variants?: Variants;
	initial?: string;
	animate?: string;
	whileInView?: string;
	viewport?: { once?: boolean };
};

function createMotion(tag: 'div' | 'h1' | 'h2' | 'p') {
	return function Motion({
		variants,
		initial: _initial,
		animate: _animate,
		whileInView,
		viewport: _viewport,
		className,
		style,
		...rest
	}: MotionProps) {
		const effect = variants?.effect;
		const motionStyle: CSSProperties | undefined = effect
			? ({ ...style, '--reveal-delay': `${variants?.delay ?? 0}s` } as CSSProperties)
			: style;

		return createElement(tag, {
			...rest,
			style: motionStyle,
			className:
				cn(
					className,
					effect && `reveal reveal-${effect}`,
					whileInView && 'reveal-on-scroll'
				) || undefined,
		});
	};
}

export const motion = {
	div: createMotion('div'),
	h1: createMotion('h1'),
	h2: createMotion('h2'),
	p: createMotion('p'),
};

export function SkillProgress({
	level,
	index,
	className,
}: {
	level: number;
	index: number;
	className?: string;
}) {
	return (
		<div
			className={cn('skill-progress', className)}
			style={
				{
					width: `${level * 10}%`,
					'--reveal-delay': `${Math.min(index, 8) * 0.05}s`,
				} as CSSProperties
			}
		/>
	);
}
