import type { LucideIcon } from 'lucide-react';

import { SectionCta } from '@/components/home/section-intro';
import { motion, fadeIn } from '@/lib/reveal';

export const cardTones = [
	{
		border: 'from-primary/60 via-white/10 to-primary/20',
		glow: 'bg-primary/30',
		iconBox: 'border-primary/30 bg-primary/20 text-primary',
		chip: 'border-primary/30 bg-primary/10 text-primary',
		text: 'text-primary',
		dot: 'bg-primary',
	},
	{
		border: 'from-secondary/60 via-white/10 to-secondary/20',
		glow: 'bg-secondary/30',
		iconBox: 'border-secondary/40 bg-secondary/20 text-violet-300',
		chip: 'border-secondary/30 bg-secondary/20 text-violet-300',
		text: 'text-violet-300',
		dot: 'bg-secondary',
	},
	{
		border: 'from-accent/60 via-white/10 to-accent/20',
		glow: 'bg-accent/20',
		iconBox: 'border-accent/30 bg-accent/20 text-accent',
		chip: 'border-accent/30 bg-accent/10 text-accent',
		text: 'text-accent',
		dot: 'bg-accent',
	},
];

export function PageFrame({
	icon: Icon,
	eyebrow,
	title,
	highlight,
	description,
	children,
}: {
	icon: LucideIcon;
	eyebrow: string;
	title: string;
	highlight: string;
	description: string;
	children: React.ReactNode;
}) {
	return (
		<div className="relative overflow-clip pb-20 pt-14 md:pb-28 md:pt-20">
			<div
				aria-hidden
				className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] max-w-full -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/10 blur-3xl"
			/>
			<div
				aria-hidden
				className="pointer-events-none absolute -left-40 top-1/3 h-[380px] w-[380px] rounded-full bg-secondary/10 blur-3xl"
			/>
			<div
				aria-hidden
				className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-[0.06] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
			/>
			<div className="container relative px-4">
				<div className="mx-auto max-w-6xl">
					<motion.div
						variants={fadeIn('down', 0.1)}
						initial="hidden"
						animate="show"
						className="mx-auto max-w-2xl text-center"
					>
						<span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
							<Icon className="h-3.5 w-3.5" />
							{eyebrow}
						</span>
						<h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
							{title} <span className="text-gradient">{highlight}</span>
						</h1>
						<p className="mt-4 text-base text-muted-foreground md:text-lg">{description}</p>
					</motion.div>
					{children}
				</div>
			</div>
		</div>
	);
}

export function StatCards({ stats }: { stats: { icon: LucideIcon; value: string | number; label: string }[] }) {
	return (
		<div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 sm:gap-5">
			{stats.map(({ icon: Icon, value, label }, index) => {
				const tone = cardTones[index % cardTones.length];
				return (
					<motion.div
						key={label}
						variants={fadeIn('up', 0.1 * (index + 1))}
						initial="hidden"
						animate="show"
						className={`rounded-2xl bg-gradient-to-br p-px shadow-lg shadow-black/20 ${tone.border}`}
					>
						<div className="relative flex h-full flex-col items-center gap-2 overflow-hidden rounded-[calc(1rem-1px)] bg-card p-3 text-center sm:flex-row sm:gap-4 sm:p-5 sm:text-left">
							<div
								aria-hidden
								className={`pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-60 blur-2xl ${tone.glow}`}
							/>
							<span
								className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-12 sm:w-12 ${tone.iconBox}`}
							>
								<Icon className="h-5 w-5" />
							</span>
							<div className="relative min-w-0">
								<p className="text-xl font-bold sm:text-2xl">{value}</p>
								<p className="text-[11px] text-muted-foreground sm:text-xs">{label}</p>
							</div>
						</div>
					</motion.div>
				);
			})}
		</div>
	);
}

export function PageCta({
	title,
	highlight,
	description,
	href = '/contact',
	action = 'Get in Touch',
}: {
	title: string;
	highlight: string;
	description: string;
	href?: string;
	action?: string;
}) {
	return (
		<div className="mt-16 rounded-3xl bg-gradient-to-r from-primary/40 via-white/10 to-secondary/40 p-px">
			<div className="flex flex-col items-center justify-between gap-6 rounded-[calc(1.5rem-1px)] bg-card p-8 text-center md:flex-row md:text-left">
				<div>
					<h2 className="text-2xl font-bold tracking-tight">
						{title} <span className="text-gradient">{highlight}</span>
					</h2>
					<p className="mt-2 text-muted-foreground">{description}</p>
				</div>
				<SectionCta href={href}>{action}</SectionCta>
			</div>
		</div>
	);
}
