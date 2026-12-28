import Link from 'next/link';
import {
	ArrowRight,
	ArrowUpRight,
	Briefcase,
	Compass,
	Cpu,
	Github,
	GraduationCap,
	Linkedin,
	Mail,
	MapPin,
	MessageCircle,
	Sparkles,
	Trophy,
	UserRound,
} from 'lucide-react';

import Image from '@/components/ui/optimized-image';
import { Button } from '@/components/ui/button';
import { cardTones, PageCta, PageFrame } from '@/components/layout/page-frame';
import { motion, fadeIn } from '@/lib/reveal';
import { getPageProfile } from '@/lib/page-data';

export const revalidate = 300;

const highlights = [
	{
		icon: GraduationCap,
		title: 'Education',
		text: 'MCA from BPUT (7.1 CGPA) and B.Sc from Utkal University — strong academic foundation in computer applications.',
		href: '/education',
	},
	{
		icon: Briefcase,
		title: 'Experience',
		text: '3+ years shipping fintech, HRMS, geospatial and enterprise products with React, Next.js, React Native and Node.js.',
		href: '/experience',
	},
	{
		icon: Cpu,
		title: 'Skills',
		text: 'MERN, TypeScript, PWA, Leaflet/GIS, Digio eKYC integrations, OAuth and analytics-driven product delivery.',
		href: '/skills',
	},
];

export default async function AboutPage() {
	const profile = await getPageProfile();
	const achievements = profile.achievements || [];
	const socials = [
		{ icon: Github, label: 'GitHub', href: profile.links?.github },
		{ icon: Linkedin, label: 'LinkedIn', href: profile.links?.linkedin },
		{ icon: MessageCircle, label: 'WhatsApp', href: profile.links?.whatsapp },
	].filter((item) => item.href);

	return (
		<PageFrame
			icon={UserRound}
			eyebrow="Who I am"
			title="About"
			highlight="Me"
			description={profile.tagline || profile.headline}
		>
			<div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-5">
				<motion.div
					variants={fadeIn('right', 0.2)}
					initial="hidden"
					animate="show"
					className="mx-auto w-full max-w-xl lg:sticky lg:top-24 lg:col-span-2"
				>
					<div className="group rounded-3xl bg-gradient-to-br from-primary/60 via-secondary/30 to-accent/50 p-px shadow-2xl shadow-primary/10">
						<div className="overflow-hidden rounded-[calc(1.5rem-1px)] bg-card">
							<div className="relative h-[360px] overflow-hidden bg-card sm:h-[420px]">
								<Image
									src={profile.image}
									alt={profile.name}
									fill
									priority
									className="object-cover transition-transform duration-700 group-hover:scale-105"
									sizes="(max-width: 1024px) 100vw, 460px"
								/>
								<div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-card from-20% via-card/70 to-transparent" />
							</div>
							<div className="relative z-10 -mt-8 p-6 pt-0">
								<h2 className="text-2xl font-bold tracking-tight">{profile.name}</h2>
								<p className="mt-1 text-sm font-medium text-primary">{profile.headline}</p>
								<div className="mt-5 space-y-3 border-t border-white/5 pt-5 text-sm">
									{profile.location && (
										<p className="flex items-center gap-3 text-muted-foreground">
											<MapPin className="h-4 w-4 shrink-0 text-primary" />
											{profile.location}
										</p>
									)}
									{profile.email && (
										<a
											href={`mailto:${profile.email}`}
											className="flex items-center gap-3 break-all text-muted-foreground transition-colors hover:text-primary"
										>
											<Mail className="h-4 w-4 shrink-0 text-primary" />
											{profile.email}
										</a>
									)}
								</div>
								{socials.length > 0 && (
									<div className="mt-5 flex gap-2.5">
										{socials.map(({ icon: Icon, label, href }) => (
											<a
												key={label}
												href={href}
												target="_blank"
												rel="noreferrer"
												aria-label={label}
												className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/20 hover:text-primary"
											>
												<Icon className="h-4 w-4" />
											</a>
										))}
									</div>
								)}
							</div>
						</div>
					</div>
				</motion.div>

				<motion.div
					variants={fadeIn('left', 0.2)}
					initial="hidden"
					animate="show"
					className="space-y-6 lg:col-span-3"
				>
					<section className="rounded-3xl bg-gradient-to-br from-primary/50 via-white/10 to-secondary/30 p-px shadow-xl shadow-black/20">
						<div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-card p-6 md:p-8">
							<div
								aria-hidden
								className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl"
							/>
							<div className="relative">
								<p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
									<Sparkles className="h-4 w-4" />
									Hello, I&apos;m {profile.name?.split(' ')[0]}
								</p>
								<h2 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">{profile.headline}</h2>
								<p className="mt-4 leading-relaxed text-muted-foreground">{profile.about}</p>
								<div className="mt-7 flex flex-wrap gap-3">
									<Button
										asChild
										size="lg"
										className="group h-12 rounded-xl bg-gradient-to-r from-primary to-secondary px-8 text-base font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 hover:brightness-110"
									>
										<a href={`mailto:${profile.email}`}>
											Hire Me
											<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
										</a>
									</Button>
									<Button
										asChild
										size="lg"
										variant="outline"
										className="h-12 rounded-xl border-white/10 bg-white/[0.04] px-6 text-base hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
									>
										<Link href="/projects">View Projects</Link>
									</Button>
								</div>
							</div>
						</div>
					</section>

					{profile.journey && (
						<section className="rounded-3xl border border-white/10 bg-card p-6 md:p-8">
							<div className="flex items-center gap-4">
								<span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-secondary/40 bg-secondary/20 text-violet-300">
									<Compass className="h-6 w-6" />
								</span>
								<h2 className="text-xl font-bold tracking-tight">My Journey</h2>
							</div>
							<p className="mt-5 border-l-2 border-secondary/50 pl-4 leading-relaxed text-muted-foreground">
								{profile.journey}
							</p>
						</section>
					)}

					{achievements.length > 0 && (
						<section className="rounded-3xl border border-white/10 bg-card p-6 md:p-8">
							<div className="flex items-center gap-4">
								<span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/20 text-accent">
									<Trophy className="h-6 w-6" />
								</span>
								<h2 className="text-xl font-bold tracking-tight">Achievements</h2>
							</div>
							<ul className="mt-5 grid gap-3 sm:grid-cols-2">
								{achievements.map((item, index) => (
									<li
										key={item}
										className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-sm sm:last:odd:col-span-2"
									>
										<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/20 text-xs font-bold text-accent">
											{index + 1}
										</span>
										<span className="pt-1">{item}</span>
									</li>
								))}
							</ul>
						</section>
					)}
				</motion.div>
			</div>

			<div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
				{highlights.map(({ icon: Icon, title, text, href }, index) => {
					const tone = cardTones[index];
					return (
						<motion.div
							key={title}
							variants={fadeIn('up', 0.1 * (index + 1))}
							initial="hidden"
							whileInView="show"
							viewport={{ once: true }}
							className="flex"
						>
							<Link
								href={href}
								className={`group w-full rounded-3xl bg-gradient-to-br p-px shadow-xl shadow-black/20 transition-transform duration-300 hover:-translate-y-1.5 ${tone.border}`}
							>
								<div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-card p-6">
									<div
										aria-hidden
										className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-70 blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${tone.glow}`}
									/>
									<span
										className={`relative flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${tone.iconBox}`}
									>
										<Icon className="h-6 w-6" />
									</span>
									<h3 className="relative mt-5 text-xl font-bold tracking-tight">{title}</h3>
									<p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
									<span className={`relative mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold ${tone.text}`}>
										Explore {title}
										<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
									</span>
								</div>
							</Link>
						</motion.div>
					);
				})}
			</div>

			<PageCta
				title="Let's build something"
				highlight="together"
				description="Have an idea or an opportunity? I'd love to hear from you."
			/>
		</PageFrame>
	);
}
