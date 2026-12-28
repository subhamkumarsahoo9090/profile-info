import Link from 'next/link';
import { Briefcase, CheckCircle2, GraduationCap, Layers, MapPin, UserRound } from 'lucide-react';

import Image from '@/components/ui/optimized-image';
import { Button } from '@/components/ui/button';
import { SectionCta, SectionIntro } from '@/components/home/section-intro';
import { SectionBackdrop } from '@/components/home/section-backdrop';
import { motion, fadeIn } from '@/lib/reveal';
import type { Profile } from '@/lib/constants';

export function AboutPreview({ profile }: { profile: Profile }) {
	const facts = [
		{
			icon: GraduationCap,
			label: 'Education',
			value: 'MCA · BPUT',
			tone: 'border-primary/30 bg-primary/20 text-primary',
		},
		{
			icon: Briefcase,
			label: 'Experience',
			value: '3+ Years',
			tone: 'border-secondary/40 bg-secondary/20 text-violet-300',
		},
		{
			icon: Layers,
			label: 'Focus',
			value: 'MERN · Mobile',
			tone: 'border-accent/30 bg-accent/20 text-accent',
		},
		{
			icon: MapPin,
			label: 'Location',
			value: profile.location,
			tone: 'border-primary/30 bg-primary/20 text-primary',
		},
	];

	const achievements = (profile.achievements || []).slice(0, 3);

	return (
		<section className="relative overflow-hidden py-16 md:py-24">
			<SectionBackdrop />

			<div className="container relative px-4">
				<SectionIntro
					icon={UserRound}
					eyebrow="Who I am"
					title="About"
					highlight="Me"
					description={profile.tagline}
				/>

				<div className="mx-auto mt-12 max-w-6xl rounded-[2rem] bg-gradient-to-br from-primary/40 via-white/10 to-secondary/40 p-px shadow-2xl shadow-black/40">
					<div className="grid grid-cols-1 items-center gap-8 rounded-[calc(2rem-1px)] bg-background/70 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 p-4 backdrop-blur-xl sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
						<motion.div
							variants={fadeIn('right', 0.2)}
							initial="hidden"
							whileInView="show"
							viewport={{ once: true }}
							className="mx-auto w-full max-w-xl"
						>
							<div className="group rounded-3xl bg-gradient-to-br from-primary/60 via-secondary/30 to-accent/50 p-px shadow-2xl shadow-primary/10">
								<div className="relative h-[380px] overflow-hidden rounded-[calc(1.5rem-1px)] bg-card sm:h-[460px]">
									<Image
										src={profile.image}
										alt={profile.name}
										fill
										className="object-cover transition-transform duration-700 group-hover:scale-105"
										sizes="(max-width: 640px) 100vw, 576px"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

									<div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-background/70 p-4 backdrop-blur-md">
										<p className="text-lg font-bold">{profile.name}</p>
										<p className="text-sm text-primary">{profile.headline}</p>
									</div>
								</div>
							</div>
						</motion.div>

						<motion.div
							variants={fadeIn('left', 0.2)}
							initial="hidden"
							whileInView="show"
							viewport={{ once: true }}
							className="mx-auto w-full max-w-xl"
						>
							<h3 className="text-2xl font-bold tracking-tight">{profile.headline}</h3>
							<p className="mt-4 leading-relaxed text-muted-foreground">{profile.summary}</p>

							{achievements.length > 0 && (
								<ul className="mt-5 space-y-2">
									{achievements.map((item) => (
										<li key={item} className="flex items-start gap-2.5 text-sm">
											<CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
											{item}
										</li>
									))}
								</ul>
							)}

							<div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
								{facts.map(({ icon: Icon, label, value, tone }) => (
									<div
										key={label}
										className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07]"
									>
										<span
											className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${tone}`}
										>
											<Icon className="h-5 w-5" />
										</span>
										<div className="min-w-0">
											<h4 className="text-xs uppercase tracking-wider text-muted-foreground">
												{label}
											</h4>
											<p className="mt-0.5 text-sm font-semibold">{value}</p>
										</div>
									</div>
								))}
							</div>

							<div className="mt-8 flex flex-wrap gap-3">
								<SectionCta href="/about">Learn More</SectionCta>
								<Button
									asChild
									size="lg"
									variant="outline"
									className="h-12 rounded-xl border-white/10 bg-white/[0.04] px-6 text-base hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
								>
									<Link href="/contact">Hire Me</Link>
								</Button>
							</div>
						</motion.div>
					</div>
				</div>
			</div>
		</section>
	);
}
