'use client';

import { useEffect, useState } from 'react';
import {
	ArrowUpRight,
	Briefcase,
	Check,
	Code2,
	Copy,
	Facebook,
	Github,
	Instagram,
	Linkedin,
	Mail,
	MapPin,
	MessageCircle,
	MessageSquareText,
	Phone,
	Rocket,
	Send,
	Smartphone,
	Sparkles,
	Tag,
	Twitter,
	User,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Image from '@/components/ui/optimized-image';
import { motion, fadeIn, staggerContainer } from '@/lib/reveal';
import { openGmailCompose } from '@/lib/gmail';
import type { Profile } from '@/lib/constants';

type ContactProfile = Pick<
	Profile,
	'name' | 'headline' | 'image' | 'email' | 'phone' | 'location' | 'links'
>;

const fieldClass =
	'h-12 rounded-xl border-white/10 bg-white/[0.04] pl-11 text-sm transition-colors placeholder:text-muted-foreground/70 hover:border-white/20 focus-visible:border-primary/60 focus-visible:bg-white/[0.06] focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-0';

const iconClass =
	'pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary';

const topics = [
	{ icon: Briefcase, label: 'Job Opportunity' },
	{ icon: Code2, label: 'Web Project' },
	{ icon: Smartphone, label: 'Mobile App' },
	{ icon: Rocket, label: 'Collaboration' },
];

const services = [
	{
		icon: Code2,
		title: 'Full-Stack Development',
		text: 'Scalable web apps with React, Next.js and Node.js.',
		tone: 'border-primary/30 bg-primary/20 text-primary',
	},
	{
		icon: Smartphone,
		title: 'Mobile Apps',
		text: 'Cross-platform experiences built with React Native.',
		tone: 'border-secondary/40 bg-secondary/20 text-violet-300',
	},
	{
		icon: Rocket,
		title: 'Product Engineering',
		text: 'End-to-end delivery from idea to production.',
		tone: 'border-accent/30 bg-accent/20 text-accent',
	},
];

const emptyForm = { name: '', subject: '', message: '' };

export function ContactContent({ profile }: { profile: ContactProfile }) {
	const [formState, setFormState] = useState(emptyForm);
	const [copied, setCopied] = useState<string | null>(null);

	useEffect(() => {
		if (!copied) return;
		const timer = setTimeout(() => setCopied(null), 2000);
		return () => clearTimeout(timer);
	}, [copied]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setFormState({
			...formState,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		openGmailCompose({
			to: profile.email,
			subject: formState.subject,
			body: `Name: ${formState.name}\n\n${formState.message}`,
		});
		setFormState(emptyForm);
	};

	async function copy(label: string, value: string) {
		try {
			await navigator.clipboard.writeText(value);
			setCopied(label);
		} catch {
			setCopied(null);
		}
	}

	const details = [
		{
			icon: Mail,
			label: 'Email',
			value: profile.email,
			href: `mailto:${profile.email}`,
			action: 'Send an email',
			copyable: true,
			border: 'from-primary/60 via-white/10 to-primary/20',
			glow: 'bg-primary/30',
			iconBox: 'border-primary/30 bg-primary/20 text-primary',
			accent: 'text-primary',
		},
		{
			icon: Phone,
			label: 'Phone',
			value: profile.phone,
			href: `tel:${profile.phone?.replace(/\s/g, '')}`,
			action: 'Call me',
			copyable: true,
			border: 'from-secondary/60 via-white/10 to-secondary/20',
			glow: 'bg-secondary/30',
			iconBox: 'border-secondary/40 bg-secondary/20 text-violet-300',
			accent: 'text-violet-300',
		},
		{
			icon: MapPin,
			label: 'Location',
			value: profile.location,
			href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
				profile.location || ''
			)}`,
			action: 'View on map',
			external: true,
			border: 'from-accent/60 via-white/10 to-accent/20',
			glow: 'bg-accent/20',
			iconBox: 'border-accent/30 bg-accent/20 text-accent',
			accent: 'text-accent',
		},
	].filter((item) => item.value);

	const links = profile.links;
	const socials = [
		{ icon: Github, label: 'GitHub', href: links?.github },
		{ icon: Linkedin, label: 'LinkedIn', href: links?.linkedin },
		{ icon: MessageCircle, label: 'WhatsApp', href: links?.whatsapp },
		{ icon: Twitter, label: 'Twitter', href: links?.twitter },
		{ icon: Instagram, label: 'Instagram', href: links?.instagram },
		{ icon: Facebook, label: 'Facebook', href: links?.facebook },
	].filter((item) => item.href);

	return (
		<div className="relative overflow-hidden pb-20 pt-14 md:pb-28 md:pt-20">
			<div
				aria-hidden
				className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] max-w-full -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/10 blur-3xl"
			/>
			<div
				aria-hidden
				className="pointer-events-none absolute -left-40 top-1/2 h-[380px] w-[380px] rounded-full bg-secondary/10 blur-3xl"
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
							<span className="relative flex h-2 w-2">
								<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75 motion-reduce:animate-none" />
								<span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
							</span>
							Open to opportunities
						</span>
						<h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
							Get in <span className="text-gradient">Touch</span>
						</h1>
						<p className="mt-4 text-base text-muted-foreground md:text-lg">
							Open to full-stack, mobile and product engineering opportunities. Have an idea or
							a role in mind? I&apos;d love to hear from you.
						</p>
					</motion.div>

					<motion.div
						variants={staggerContainer()}
						initial="hidden"
						animate="show"
						className="mt-10 grid grid-cols-1 gap-4 md:mt-12 lg:grid-cols-3 lg:gap-5"
					>
						{details.map((item, index) => {
							const Icon = item.icon;
							const isCopied = copied === item.label;
							return (
								<motion.div
									key={item.label}
									variants={fadeIn('up', 0.1 * (index + 1))}
									className="flex"
								>
									<div
										className={`group w-full rounded-3xl bg-gradient-to-br p-px shadow-xl shadow-black/20 transition-transform duration-300 hover:-translate-y-1 ${item.border}`}
									>
										<div className="relative flex h-full items-start gap-3 overflow-hidden rounded-[calc(1.5rem-1px)] bg-card p-4 sm:gap-4 sm:p-5 lg:flex-col lg:items-stretch lg:gap-0 lg:p-6">
											<div
												aria-hidden
												className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-70 blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${item.glow}`}
											/>
											<span
												className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 lg:h-12 lg:w-12 ${item.iconBox}`}
											>
												<Icon className="h-6 w-6" />
											</span>
											{item.copyable && (
												<button
													type="button"
													onClick={() => copy(item.label, item.value)}
													aria-label={isCopied ? `${item.label} copied` : `Copy ${item.label}`}
													className="absolute bottom-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-white/20 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 lg:bottom-auto lg:right-6 lg:top-6"
												>
													{isCopied ? (
														<Check className="h-4 w-4 text-primary" />
													) : (
														<Copy className="h-4 w-4" />
													)}
												</button>
											)}
											<div className="relative flex min-w-0 flex-1 flex-col lg:mt-5">
												<p className="text-xs uppercase tracking-wider text-muted-foreground">
													{item.label}
												</p>
												<p className="mt-1 break-words text-sm font-semibold sm:text-base lg:text-sm xl:text-base">
													{item.value}
												</p>
												<a
													href={item.href}
													{...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
													className={`mt-auto inline-flex w-fit items-center gap-1 pt-4 text-sm font-medium hover:underline ${item.accent}`}
												>
													{item.action}
													<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
												</a>
											</div>
										</div>
									</div>
								</motion.div>
							);
						})}
					</motion.div>

					<motion.div
						variants={fadeIn('up', 0.4)}
						initial="hidden"
						animate="show"
						className="mt-8 rounded-3xl bg-gradient-to-br from-primary/50 via-secondary/30 to-accent/40 p-px shadow-2xl shadow-primary/10"
					>
						<div className="grid overflow-hidden rounded-[calc(1.5rem-1px)] bg-card lg:grid-cols-5">
							<div className="p-6 sm:p-8 md:p-10 lg:col-span-3">
								<div className="flex items-center gap-2">
									<Sparkles className="h-5 w-5 text-accent" />
									<h2 className="text-2xl font-bold tracking-tight">Send me a message</h2>
								</div>
								<p className="mt-2 text-sm text-muted-foreground">
									Fill in the details below and Gmail will open with your message ready to send.
								</p>

								<form onSubmit={handleSubmit} className="mt-8 space-y-5">
									<div className="space-y-2">
										<label htmlFor="contact-page-name" className="text-sm font-medium">
											Name
										</label>
										<div className="group relative">
											<User className={iconClass} />
											<Input
												id="contact-page-name"
												name="name"
												placeholder="Your Name"
												autoComplete="name"
												value={formState.name}
												onChange={handleChange}
												required
												className={fieldClass}
											/>
										</div>
									</div>

									<div className="space-y-2">
										<label htmlFor="contact-page-subject" className="text-sm font-medium">
											Subject
										</label>
										<div className="flex flex-wrap gap-2 pb-1">
											{topics.map(({ icon: Icon, label }) => {
												const active = formState.subject === label;
												return (
													<button
														key={label}
														type="button"
														aria-pressed={active}
														onClick={() =>
															setFormState((state) => ({
																...state,
																subject: active ? '' : label,
															}))
														}
														className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
															active
																? 'border-primary/60 bg-primary/20 text-primary'
																: 'border-white/10 bg-white/[0.04] text-muted-foreground hover:border-primary/40 hover:text-foreground'
														}`}
													>
														<Icon className="h-3.5 w-3.5" />
														{label}
													</button>
												);
											})}
										</div>
										<div className="group relative">
											<Tag className={iconClass} />
											<Input
												id="contact-page-subject"
												name="subject"
												placeholder="Pick a topic or write your own"
												value={formState.subject}
												onChange={handleChange}
												required
												className={fieldClass}
											/>
										</div>
									</div>

									<div className="space-y-2">
										<label htmlFor="contact-page-message" className="text-sm font-medium">
											Message
										</label>
										<div className="group relative">
											<MessageSquareText className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
											<Textarea
												id="contact-page-message"
												name="message"
												placeholder="Tell me about your project or idea..."
												value={formState.message}
												onChange={handleChange}
												required
												className={`${fieldClass} h-auto min-h-[180px] resize-y py-3.5`}
											/>
										</div>
									</div>

									<Button
										type="submit"
										size="lg"
										className="group h-12 w-full rounded-xl bg-gradient-to-r from-primary to-secondary text-base font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 hover:brightness-110"
									>
										Send Message
										<Send className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1" />
									</Button>
								</form>
							</div>

							<aside className="relative flex flex-col justify-between gap-8 overflow-hidden border-t border-white/5 bg-gradient-to-br from-primary/20 via-secondary/20 to-card p-6 sm:p-8 md:p-10 lg:col-span-2 lg:border-l lg:border-t-0">
								<div
									aria-hidden
									className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary/30 blur-3xl"
								/>

								<div className="relative">
									<div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
										<div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-primary/20 ring-2 ring-primary/40">
											{profile.image ? (
												<Image
													src={profile.image}
													alt={profile.name}
													fill
													sizes="64px"
													className="object-cover"
												/>
											) : (
												<User className="h-7 w-7 text-primary" />
											)}
										</div>
										<div className="min-w-0">
											<p className="font-bold">{profile.name}</p>
											<p className="text-sm text-primary">{profile.headline}</p>
										</div>
									</div>

									<h3 className="mt-8 text-lg font-semibold">How I can help</h3>
									<ul className="mt-4 space-y-4">
										{services.map(({ icon: Icon, title, text, tone }) => (
											<li key={title} className="flex items-start gap-4">
												<span
													className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${tone}`}
												>
													<Icon className="h-5 w-5" />
												</span>
												<div>
													<p className="text-sm font-semibold">{title}</p>
													<p className="mt-0.5 text-sm text-muted-foreground">{text}</p>
												</div>
											</li>
										))}
									</ul>
								</div>

								<div className="relative space-y-5">
									{links?.whatsapp && (
										<a
											href={links.whatsapp}
											target="_blank"
											rel="noreferrer"
											className="group flex items-center justify-between rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 transition-colors hover:border-emerald-400/60 hover:bg-emerald-400/20"
										>
											<span className="flex items-center gap-3">
												<MessageCircle className="h-5 w-5 text-emerald-400" />
												<span>
													<span className="block text-sm font-semibold">Chat on WhatsApp</span>
													<span className="block text-xs text-muted-foreground">
														For a quick conversation
													</span>
												</span>
											</span>
											<ArrowUpRight className="h-4 w-4 text-emerald-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
										</a>
									)}

									{socials.length > 0 && (
										<div>
											<p className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">
												Find me online
											</p>
											<div className="flex flex-wrap gap-2.5">
												{socials.map(({ icon: Icon, label, href }) => (
													<a
														key={label}
														href={href}
														target="_blank"
														rel="noreferrer"
														aria-label={label}
														title={label}
														className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/20 hover:text-primary"
													>
														<Icon className="h-4 w-4" />
													</a>
												))}
											</div>
										</div>
									)}
								</div>
							</aside>
						</div>
					</motion.div>
				</div>
			</div>
		</div>
	);
}
