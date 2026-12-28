import { Brain, Code2, Cpu, Zap } from 'lucide-react';

import { SectionCta, SectionIntro } from '@/components/home/section-intro';
import { SectionBackdrop } from '@/components/home/section-backdrop';
import type { Skill } from '@/lib/constants';
import { motion, SkillProgress, staggerContainer, fadeIn } from '@/lib/reveal';

const categories = [
	{
		key: 'technical',
		title: 'Technical Expertise',
		subtitle: 'Core development',
		icon: Cpu,
		border: 'from-primary/60 via-white/10 to-primary/20',
		glow: 'bg-primary/30',
		iconBox: 'border-primary/30 bg-primary/20 text-primary',
		badge: 'bg-primary/10 text-primary',
		bar: 'bg-gradient-to-r from-primary/60 to-primary',
	},
	{
		key: 'software',
		title: 'Software Proficiency',
		subtitle: 'Tools & platforms',
		icon: Code2,
		border: 'from-secondary/60 via-white/10 to-secondary/20',
		glow: 'bg-secondary/30',
		iconBox: 'border-secondary/40 bg-secondary/20 text-violet-300',
		badge: 'bg-secondary/20 text-violet-300',
		bar: 'bg-gradient-to-r from-secondary/60 to-violet-400',
	},
	{
		key: 'soft',
		title: 'Soft Skills',
		subtitle: 'How I work',
		icon: Brain,
		border: 'from-accent/60 via-white/10 to-accent/20',
		glow: 'bg-accent/20',
		iconBox: 'border-accent/30 bg-accent/20 text-accent',
		badge: 'bg-accent/10 text-accent',
		bar: 'bg-gradient-to-r from-accent/60 to-accent',
	},
] as const;

export function SkillsPreview({ skills }: { skills: Skill[] }) {
	const groups = categories
		.map((category) => {
			const items = skills
				.filter((skill) => skill.category === category.key)
				.sort((a, b) => b.level - a.level);
			return { ...category, top: items.slice(0, 4), rest: items.slice(4) };
		})
		.filter((group) => group.top.length > 0);

	return (
		<section className="relative overflow-hidden py-16 md:py-24">
			<SectionBackdrop />

			<div className="container relative px-4">
				<SectionIntro
					icon={Zap}
					eyebrow="What I bring"
					title="Technical"
					highlight="Skills"
					description="Production skills across React, Next.js, React Native, Node.js, MongoDB and GIS."
				/>

				<motion.div
					variants={staggerContainer()}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true }}
					className="mx-auto mt-12 grid max-w-xl grid-cols-1 gap-6 lg:max-w-6xl lg:grid-cols-3"
				>
					{groups.map((group, groupIndex) => {
						const Icon = group.icon;
						return (
							<motion.div
								key={group.key}
								variants={fadeIn('up', 0.1 * (groupIndex + 1))}
								className="flex"
							>
								<div
									className={`group w-full rounded-3xl bg-gradient-to-br p-px shadow-xl shadow-black/20 transition-transform duration-300 hover:-translate-y-1.5 ${group.border}`}
								>
									<div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-card p-6 lg:p-7">
										<div
											aria-hidden
											className={`pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-70 ${group.glow}`}
										/>

										<div className="relative flex items-center gap-4">
											<span
												className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${group.iconBox}`}
											>
												<Icon className="h-6 w-6" />
											</span>
											<div className="min-w-0">
												<h3 className="text-lg font-bold leading-tight">{group.title}</h3>
												<p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
													{group.subtitle}
												</p>
											</div>
										</div>

										<div className="relative mt-7 space-y-5">
											{group.top.map((skill, index) => (
												<div key={skill._id || index}>
													<div className="mb-2 flex items-center justify-between gap-3">
														<span className="text-sm font-medium">{skill.name}</span>
														<span
															className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${group.badge}`}
														>
															{skill.level}/10
														</span>
													</div>
													<div className="skill-bar !bg-white/[0.06]">
														<SkillProgress
															level={skill.level}
															index={index}
															className={`!bg-transparent ${group.bar}`}
														/>
													</div>
												</div>
											))}
										</div>

										{group.rest.length > 0 && (
											<div className="relative pt-7">
												<div className="flex flex-wrap gap-2 border-t border-white/5 pt-5">
													{group.rest.slice(0, 3).map((skill, index) => (
														<span
															key={skill._id || index}
															className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-muted-foreground"
														>
															{skill.name}
														</span>
													))}
													{group.rest.length > 3 && (
														<span className="rounded-full px-1.5 py-1 text-xs text-muted-foreground">
															+{group.rest.length - 3} more
														</span>
													)}
												</div>
											</div>
										)}
									</div>
								</div>
							</motion.div>
						);
					})}
				</motion.div>

				<div className="mt-12 flex justify-center">
					<SectionCta href="/skills">View All Skills</SectionCta>
				</div>
			</div>
		</section>
	);
}
