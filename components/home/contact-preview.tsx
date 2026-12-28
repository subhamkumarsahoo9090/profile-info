'use client';

import { useState } from 'react';
import {
	Github,
	Linkedin,
	Mail,
	MapPin,
	MessageCircle,
	MessageSquareText,
	Phone,
	Send,
	Sparkles,
	User,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion, fadeIn } from '@/lib/reveal';
import { openGmailCompose } from '@/lib/gmail';
import { SectionBackdrop } from '@/components/home/section-backdrop';
import type { Profile } from '@/lib/constants';

type ContactInfo = Pick<Profile, 'email' | 'phone' | 'location' | 'links'>;

const fieldClass =
	'h-12 rounded-xl border-white/10 bg-white/[0.04] pl-11 text-sm transition-colors placeholder:text-muted-foreground/70 hover:border-white/20 focus-visible:border-primary/60 focus-visible:bg-white/[0.06] focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-0';

export function ContactPreview({ contact }: { contact: ContactInfo }) {
	const [formState, setFormState] = useState({
		name: '',
		message: '',
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setFormState({
			...formState,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		openGmailCompose({
			to: contact.email,
			subject: `Message from ${formState.name}`,
			body: `Name: ${formState.name}\n\n${formState.message}`,
		});
		setFormState({ name: '', message: '' });
	};

	const details = [
		{ icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
		{
			icon: Phone,
			label: 'Phone',
			value: contact.phone,
			href: `tel:${contact.phone?.replace(/\s/g, '')}`,
		},
		{ icon: MapPin, label: 'Location', value: contact.location },
	].filter((item) => item.value);

	const socials = [
		{ icon: Github, label: 'GitHub', href: contact.links?.github },
		{ icon: Linkedin, label: 'LinkedIn', href: contact.links?.linkedin },
		{ icon: MessageCircle, label: 'WhatsApp', href: contact.links?.whatsapp },
	].filter((item) => item.href);

	return (
		<section className="relative overflow-hidden pb-20 pt-16 md:pb-28 md:pt-24">
			<SectionBackdrop side="right" />

			<div className="container relative px-4">
				<motion.div
					variants={fadeIn('up', 0.2)}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true }}
					className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-primary/50 via-secondary/30 to-accent/40 p-px shadow-2xl shadow-primary/10"
				>
					<div className="grid overflow-hidden rounded-[calc(1.5rem-1px)] bg-card lg:grid-cols-5">
						<div className="relative flex flex-col justify-between gap-10 overflow-hidden bg-gradient-to-br from-primary/20 via-secondary/20 to-card p-6 sm:p-8 md:p-10 lg:col-span-2">
							<div
								aria-hidden
								className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary/30 blur-3xl"
							/>

							<div className="relative">
								<span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
									<span className="relative flex h-2 w-2">
										<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75 motion-reduce:animate-none" />
										<span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
									</span>
									Let&apos;s connect
								</span>
								<h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
									Get In <span className="text-gradient">Touch</span>
								</h2>
								<p className="mt-3 text-muted-foreground">
									Interested in working together or have a question? Feel free to reach out!
								</p>

								<ul className="mt-8 space-y-4">
									{details.map(({ icon: Icon, label, value, href }) => {
										const content = (
											<>
												<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-primary transition-colors group-hover:border-primary/50 group-hover:bg-primary/20">
													<Icon className="h-5 w-5" />
												</span>
												<span className="min-w-0">
													<span className="block text-xs uppercase tracking-wider text-muted-foreground">
														{label}
													</span>
													<span className="block break-words text-sm font-medium transition-colors group-hover:text-primary">
														{value}
													</span>
												</span>
											</>
										);
										return (
											<li key={label}>
												{href ? (
													<a href={href} className="group flex items-center gap-4">
														{content}
													</a>
												) : (
													<div className="flex items-center gap-4">{content}</div>
												)}
											</li>
										);
									})}
								</ul>
							</div>

							{socials.length > 0 && (
								<div className="relative flex gap-3">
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

						<div className="border-t border-white/5 p-6 sm:p-8 md:p-10 lg:col-span-3 lg:border-l lg:border-t-0">
							<div className="mb-6 flex items-center gap-2">
								<Sparkles className="h-5 w-5 text-accent" />
								<h3 className="text-xl font-semibold">Send me a message</h3>
							</div>

							<form onSubmit={handleSubmit} className="space-y-5">
								<div className="space-y-2">
									<label htmlFor="contact-name" className="text-sm font-medium">
										Name
									</label>
									<div className="group relative">
										<User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
										<Input
											id="contact-name"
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
									<label htmlFor="contact-message" className="text-sm font-medium">
										Message
									</label>
									<div className="group relative">
										<MessageSquareText className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
										<Textarea
											id="contact-message"
											name="message"
											placeholder="Tell me about your project or idea..."
											value={formState.message}
											onChange={handleChange}
											required
											className={`${fieldClass} h-auto min-h-[170px] resize-y py-3.5`}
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
					</div>
				</motion.div>
			</div>
		</section>
	);
}
