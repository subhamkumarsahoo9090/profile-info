import { Award, Building2, Calendar, GraduationCap, MapPin, Trophy } from 'lucide-react';

import { cardTones, PageCta, PageFrame, StatCards } from '@/components/layout/page-frame';
import { getPageItems } from '@/lib/page-data';
import { motion, fadeIn } from '@/lib/reveal';

export const revalidate = 300;

export default async function EducationPage() {
	const education = await getPageItems('education');
	const institutions = new Set(education.map((edu) => edu.institution)).size;
	const achievements = education.reduce((total, edu) => total + (edu.achievements?.length || 0), 0);

	return (
		<PageFrame
			icon={GraduationCap}
			eyebrow="Academic background"
			title="My"
			highlight="Education"
			description="Academic background supporting full-stack engineering and product delivery."
		>
			<StatCards
				stats={[
					{ icon: GraduationCap, value: education.length, label: 'Degrees' },
					{ icon: Building2, value: institutions, label: 'Institutions' },
					{ icon: Trophy, value: achievements, label: 'Achievements' },
				]}
			/>

			<div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
				{education.map((edu, index) => {
					const tone = cardTones[index % cardTones.length];
					const period = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');
					const facts = [
						{ icon: Building2, label: 'Institution', value: edu.institution },
						{ icon: MapPin, label: 'Location', value: edu.location },
						{ icon: Calendar, label: 'Duration', value: period },
					].filter((fact) => fact.value);

					return (
						<motion.div
							key={edu._id || index}
							variants={fadeIn('up', 0.15 * (index + 1))}
							initial="hidden"
							animate="show"
							className="flex"
						>
							<article
								className={`group w-full rounded-3xl bg-gradient-to-br p-px shadow-xl shadow-black/20 transition-transform duration-300 hover:-translate-y-1 ${tone.border}`}
							>
								<div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-card p-6 md:p-8">
									<div
										aria-hidden
										className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-70 blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${tone.glow}`}
									/>
									<GraduationCap
										aria-hidden
										className={`pointer-events-none absolute -bottom-6 -right-6 h-40 w-40 opacity-[0.05] ${tone.text}`}
									/>

									<div className="relative flex items-start justify-between gap-4">
										<span
											className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${tone.iconBox}`}
										>
											<GraduationCap className="h-7 w-7" />
										</span>
										{edu.gpa && (
											<span className={`rounded-2xl border px-4 py-2 text-center ${tone.chip}`}>
												<span className="block text-[10px] font-medium uppercase tracking-wider opacity-80">
													Score
												</span>
												<span className="block text-lg font-bold leading-tight">{edu.gpa}</span>
											</span>
										)}
									</div>

									<h2 className="relative mt-6 text-3xl font-bold tracking-tight">{edu.degree}</h2>
									{edu.field && <p className={`relative mt-1 font-medium ${tone.text}`}>{edu.field}</p>}

									<dl className="relative mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
										{facts.map(({ icon: Icon, label, value }) => (
											<div
												key={label}
												className={`flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-3 ${
													label === 'Institution' ? 'sm:col-span-2' : ''
												}`}
											>
												<Icon className={`h-4 w-4 shrink-0 ${tone.text}`} />
												<div className="min-w-0">
													<dt className="text-[10px] uppercase tracking-wider text-muted-foreground">
														{label}
													</dt>
													<dd className="break-words text-sm font-medium">{value}</dd>
												</div>
											</div>
										))}
									</dl>

									{edu.achievements?.length > 0 && (
										<div className="relative mt-6 border-t border-white/5 pt-6">
											<h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
												Achievements
											</h3>
											<ul className="mt-4 space-y-3">
												{edu.achievements.map((achievement, i) => (
													<li key={i} className="flex items-start gap-3">
														<Award className={`mt-0.5 h-4 w-4 shrink-0 ${tone.text}`} />
														<span className="text-sm leading-relaxed text-muted-foreground">
															{achievement}
														</span>
													</li>
												))}
											</ul>
										</div>
									)}
								</div>
							</article>
						</motion.div>
					);
				})}
			</div>

			<PageCta
				title="See how I apply"
				highlight="what I learned"
				description="Explore my professional experience across fintech, HRMS and geospatial systems."
				href="/experience"
				action="View Experience"
			/>
		</PageFrame>
	);
}
