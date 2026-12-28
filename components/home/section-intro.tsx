import Link from 'next/link';
import { ArrowRight, type LucideIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';

export function SectionIntro({
	icon: Icon,
	eyebrow,
	title,
	highlight,
	description,
}: {
	icon: LucideIcon;
	eyebrow: string;
	title: string;
	highlight: string;
	description?: string;
}) {
	return (
		<div className="mx-auto max-w-2xl text-center">
			<span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
				<Icon className="h-3.5 w-3.5" />
				{eyebrow}
			</span>
			<h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
				{title} <span className="text-gradient">{highlight}</span>
			</h2>
			{description && <p className="mt-3 text-muted-foreground">{description}</p>}
		</div>
	);
}

export function SectionCta({ href, children }: { href: string; children: React.ReactNode }) {
	return (
		<Button
			asChild
			size="lg"
			className="group h-12 rounded-xl bg-gradient-to-r from-primary to-secondary px-8 text-base font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 hover:brightness-110"
		>
			<Link href={href}>
				{children}
				<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
			</Link>
		</Button>
	);
}
