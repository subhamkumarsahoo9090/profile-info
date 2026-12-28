import { Briefcase, Building2, Calendar, CheckCircle2, Code2, MapPin, Wrench } from 'lucide-react';

import { cardTones, PageCta, PageFrame, StatCards } from '@/components/layout/page-frame';
import { getPageItems } from '@/lib/page-data';
import { motion, fadeIn } from '@/lib/reveal';

export const revalidate = 300;

export default async function ExperiencePage() {
	const experiences = await getPageItems('experiences');
	const companies = new Set(experiences.map((exp) => exp.company)).size;
	const technologies = new Set(experiences.flatMap((exp) => exp.technologies || [])).size;

	return (
		<PageFrame
			icon={Briefcase}
			eyebrow="Career journey"
			title="Professional"
			highlight="Experience"
			description="Roles across TechCulture and Technowell delivering fintech, HRMS, geospatial and offline-first mobile systems."
		>
			<StatCards
				stats={[
					{ icon: Briefcase, value: experiences.length, label: 'Roles' },
					{ icon: Building2, value: companies, label: 'Companies' },
					{ icon: Code2, value: technologies, label: 'Technologies' },
				]}
			/>

			<div className="relative mx-auto mt-14 max-w-5xl">
				<div
					aria-hidden
					className="absolute bottom-0 left-[11px] top-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent md:left-[215px]"
				/>
				<ol className="space-y-10">
					{experiences.map((exp, index) => {
						const tone = cardTones[index % cardTones.length];
						const current = /present|current/i.test(exp.endDate || '');
						const period = [exp.startDate, exp.endDate].filter(Boolean).join(' – ');
						return (
							<li key={exp._id || index} className="relative pl-9 md:grid md:grid-cols-[180px_1fr] md:gap-[70px] md:pl-0">
								<span
									aria-hidden
									className={`absolute left-0 top-7 flex h-6 w-6 items-center justify-center rounded-full border bg-background md:left-[204px] ${tone.iconBox}`}
								>
									{current && (
										<span
											className={`absolute inset-0 animate-ping rounded-full opacity-40 motion-reduce:animate-none ${tone.dot}`}
										/>
									)}
									<span className={`h-2.5 w-2.5 rounded-full ${tone.dot}`} />
								</span>

								<div className="hidden pt-6 text-right md:block">
									<p className={`text-sm font-semibold ${tone.text}`}>{period}</p>
									{exp.location && (
										<p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
											<MapPin className="h-3.5 w-3.5" />
											{exp.location}
										</p>
									)}
								</div>

								<motion.div variants={fadeIn('up', 0.15 * (index + 1))} initial="hidden" animate="show">
									<article
										className={`group rounded-3xl bg-gradient-to-br p-px shadow-xl shadow-black/20 ${tone.border}`}
									>
										<div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-card p-5 sm:p-8">
											<div
												aria-hidden
												className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-70 blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${tone.glow}`}
											/>
											<div className="relative flex flex-col gap-4 sm:flex-row sm:items-start">
												<span
													className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border text-xl font-bold transition-transform duration-300 group-hover:scale-105 ${tone.iconBox}`}
												>
													{(exp.company || exp.title || '?').charAt(0).toUpperCase()}
												</span>
												<div className="min-w-0 flex-1">
													<div className="flex flex-wrap items-center gap-3">
														<h2 className="text-xl font-bold tracking-tight sm:text-2xl">{exp.title}</h2>
														{current && (
															<span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
																<span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
																Current
															</span>
														)}
													</div>
													<p className={`mt-1 font-medium ${tone.text}`}>{exp.company}</p>
													<div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground md:hidden">
														{period && (
															<span className="inline-flex items-center gap-1.5">
																<Calendar className="h-3.5 w-3.5" />
																{period}
															</span>
														)}
														{exp.location && (
															<span className="inline-flex items-center gap-1.5">
																<MapPin className="h-3.5 w-3.5" />
																{exp.location}
															</span>
														)}
													</div>
												</div>
											</div>

											{exp.description?.length > 0 && (
												<div className="relative mt-6 border-t border-white/5 pt-6">
													<h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
														Key Responsibilities
													</h3>
													<ul className="mt-4 space-y-3">
														{exp.description.map((item, i) => (
															<li key={i} className="flex items-start gap-3">
																<CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${tone.text}`} />
																<span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
															</li>
														))}
													</ul>
												</div>
											)}

											{exp.technologies?.length > 0 && (
												<div className="relative mt-6 border-t border-white/5 pt-6">
													<h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
														<Wrench className="h-3.5 w-3.5" />
														Technologies & Tools
													</h3>
													<div className="mt-4 flex flex-wrap gap-2">
														{exp.technologies.map((tech, i) => (
															<span
																key={i}
																className={`rounded-full border px-2.5 py-1 text-xs font-medium ${tone.chip}`}
															>
																{tech}
															</span>
														))}
													</div>
												</div>
											)}
										</div>
									</article>
								</motion.div>
							</li>
						);
					})}
				</ol>
			</div>

			<PageCta
				title="Let's work"
				highlight="together"
				description="Looking for a developer to join your team? I'd love to hear from you."
			/>
		</PageFrame>
	);
}
