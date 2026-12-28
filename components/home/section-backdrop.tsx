const glows = {
	left: 'bg-[radial-gradient(ellipse_at_15%_45%,hsl(var(--primary)/0.18),transparent_55%),radial-gradient(ellipse_at_85%_60%,hsl(var(--secondary)/0.2),transparent_55%),radial-gradient(ellipse_at_50%_20%,hsl(var(--accent)/0.06),transparent_45%)]',
	right:
		'bg-[radial-gradient(ellipse_at_85%_45%,hsl(var(--primary)/0.18),transparent_55%),radial-gradient(ellipse_at_15%_60%,hsl(var(--secondary)/0.2),transparent_55%),radial-gradient(ellipse_at_50%_20%,hsl(var(--accent)/0.06),transparent_45%)]',
};

export function SectionBackdrop({ side = 'left', hero = false }: { side?: keyof typeof glows; hero?: boolean }) {
	const mask = hero
		? '[mask-image:linear-gradient(to_bottom,black_70%,transparent)]'
		: '[mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)]';
	return (
		<div aria-hidden className={`pointer-events-none absolute inset-0 ${mask}`}>
			<div className={`absolute inset-0 ${glows[side]}`} />
			<div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
		</div>
	);
}
