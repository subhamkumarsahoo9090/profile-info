import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronRight, Github, Linkedin, MapPin } from 'lucide-react';

import { siteConfig } from '@/lib/site-config';
import { getPageProfile } from '@/lib/page-data';
import { FooterWave } from '@/components/layout/footer-wave';

function NaukriIcon({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
			<path
				d="M6.5 19V11a5.5 5.5 0 0 1 11 0v8"
				stroke="currentColor"
				strokeWidth="2.6"
				strokeLinecap="round"
			/>
			<circle cx="6.5" cy="4.5" r="1.8" fill="currentColor" />
		</svg>
	);
}

function resolveLink(value: string | undefined, fallback: string) {
	const link = value?.trim();
	if (!link) return fallback;
	return /^https?:\/\//i.test(link) ? link : `https://${link}`;
}

const navColumns = [
	{
		title: 'About',
		accent: 'bg-primary',
		links: [
			{ title: 'About Me', href: '/about' },
			{ title: 'Education', href: '/education' },
			{ title: 'Skills', href: '/skills' },
		],
	},
	{
		title: 'Work',
		accent: 'bg-secondary',
		links: [
			{ title: 'Experience', href: '/experience' },
			{ title: 'Projects', href: '/projects' },
			{ title: 'Certificates', href: '/certificates' },
		],
	},
	{
		title: 'Connect',
		accent: 'bg-accent',
		links: [
			{ title: 'Blog', href: '/blog' },
			{ title: 'Contact', href: '/contact' },
			{ title: 'Resume', href: '#', download: true },
		],
	},
];

export async function Footer() {
	const currentYear = new Date().getFullYear();
	const profile = await getPageProfile();

	const socialLinks = [
		{
			icon: NaukriIcon,
			href: resolveLink(profile.links?.naukri, siteConfig.links.naukri),
			label: 'Naukri',
			hint: 'Professional profile',
			tone: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
			hover: 'hover:border-sky-400/40',
		},
		{
			icon: Linkedin,
			href: resolveLink(profile.links?.linkedin, siteConfig.links.linkedin),
			label: 'LinkedIn',
			hint: 'Connect with me',
			tone: 'border-blue-400/30 bg-blue-500/10 text-blue-300',
			hover: 'hover:border-blue-400/40',
		},
		{
			icon: Github,
			href: resolveLink(profile.links?.github, siteConfig.links.github),
			label: 'GitHub',
			hint: 'Code & repositories',
			tone: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
			hover: 'hover:border-violet-400/40',
		},
	];

	return (
		<footer className="relative z-10 bg-card pb-8 pt-8 md:pt-10">
			<div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
				<div className="absolute -left-32 top-16 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
				<div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
				<div className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,transparent,black_40%,transparent)]" />
			</div>
			<FooterWave />
			<div className="container relative mx-auto px-4">
				<div className="mx-auto max-w-6xl">
					<div className="grid gap-10 lg:grid-cols-12">
						<div className="lg:col-span-5">
							<Link href="/" className="inline-flex items-center gap-3">
								<Image
									src="/android-chrome-192x192.png"
									alt=""
									width={40}
									height={40}
									className="h-10 w-10 rounded-xl ring-1 ring-white/10"
								/>
								<span className="text-2xl font-bold text-gradient">{siteConfig.name}</span>
							</Link>
							<p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
								{profile.headline} — MERN, React Native, Next.js and TypeScript products.
							</p>
							{profile.location && (
								<p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
									<MapPin className="h-3.5 w-3.5 text-primary" />
									{profile.location}
								</p>
							)}
						</div>

						<nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
							{navColumns.map((column) => (
								<div key={column.title}>
									<h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
										<span className={`h-4 w-1 rounded-full ${column.accent}`} />
										{column.title}
									</h3>
									<ul className="space-y-2.5">
										{column.links.map((link) => (
											<li key={link.title}>
												<Link
													href={link.href}
													className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
													{...('download' in link && link.download ? { download: true } : {})}
												>
													<ChevronRight className="h-3.5 w-3.5 opacity-40 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
													{link.title}
												</Link>
											</li>
										))}
									</ul>
								</div>
							))}
						</nav>
					</div>

					<div className="mt-10">
						<p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
							Find me online
						</p>
						<div className="grid gap-3 sm:grid-cols-3">
							{socialLinks.map(({ icon: Icon, href, label, hint, tone, hover }) => (
								<a
									key={label}
									href={href}
									target="_blank"
									rel="noreferrer"
									className={`group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/5 ${hover}`}
								>
									<span
										className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${tone}`}
									>
										<Icon className="h-5 w-5" />
									</span>
									<span className="min-w-0 flex-1">
										<span className="block text-sm font-semibold">{label}</span>
										<span className="block truncate text-xs text-muted-foreground">{hint}</span>
									</span>
									<ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
								</a>
							))}
						</div>
					</div>

					<div className="my-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

					<div className="flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
						<p className="text-muted-foreground">
							© {currentYear} {siteConfig.name}. All rights reserved.
						</p>
						<div className="flex gap-5">
							<Link href="/privacy" prefetch={false} className="text-muted-foreground transition-colors hover:text-primary">
								Privacy Policy
							</Link>
							<Link href="/terms" prefetch={false} className="text-muted-foreground transition-colors hover:text-primary">
								Terms of Service
							</Link>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
