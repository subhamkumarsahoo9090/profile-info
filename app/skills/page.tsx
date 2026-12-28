import { Brain, Code2, Cpu, Languages, Layers, Star, Zap } from 'lucide-react';

import { cardTones, PageCta, PageFrame, StatCards } from '@/components/layout/page-frame';
import { getPageItems } from '@/lib/page-data';
import type { Skill } from '@/lib/constants';
import { motion, SkillProgress, fadeIn } from '@/lib/reveal';

export const revalidate = 300;

const categories = [
	{
		key: 'technical',
		title: 'Technical Skills',
		subtitle: 'Core development',
		icon: Cpu,
		bar: 'bg-gradient-to-r from-primary/60 to-primary',
	},
	{
		key: 'software',
		title: 'Software Proficiency',
		subtitle: 'Tools & platforms',
		icon: Code2,
		bar: 'bg-gradient-to-r from-secondary/60 to-violet-400',
	},
	{
		key: 'soft',
		title: 'Soft Skills',
		subtitle: 'How I work',
		icon: Brain,
		bar: 'bg-gradient-to-r from-accent/60 to-accent',
	},
] as const;

const byLevel = (a: Skill, b: Skill) => b.level - a.level;

export default async function SkillsPage() {
	const skills = await getPageItems('skills');
	const groups = categories
		.map((category, index) => ({
			...category,
			tone: cardTones[index],
			items: skills.filter((skill) => skill.category === category.key).sort(byLevel),
		}))
		.filter((group) => group.items.length > 0);
	const languages = skills.filter((skill) => skill.category === 'language').sort(byLevel);
	const advanced = skills.filter((skill) => skill.level >= 8).length;
	const categoryCount = groups.length + (languages.length > 0 ? 1 : 0);

	return (
		<PageFrame
			icon={Zap}
			eyebrow="What I bring"
			title="Skills &"
			highlight="Expertise"
			description="Frontend, mobile, backend, databases, GIS and integration skills from production delivery."
		>
			<StatCards
				stats={[
					{ icon: Zap, value: skills.length, label: 'Skills' },
					{ icon: Star, value: advanced, label: 'Rated 8+' },
					{ icon: Layers, value: categoryCount, label: 'Categories' },
				]}
			/>

			<div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
				{groups.map((group, groupIndex) => {
					const Icon = group.icon;
					const wide = groups.length % 2 === 1 && groupIndex === groups.length - 1;
					return (
						<motion.div
							key={group.key}
							variants={fadeIn('up', 0.1 * (groupIndex + 1))}
							initial="hidden"
							animate="show"
							className={`flex ${wide ? 'md:col-span-2' : ''}`}
						>
							<section
								className={`group w-full rounded-3xl bg-gradient-to-br p-px shadow-xl shadow-black/20 ${group.tone.border}`}
							>
								<div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-card p-6 md:p-8">
									<div
										aria-hidden
										className={`pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-70 blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${group.tone.glow}`}
									/>
									<div className="relative flex items-center gap-4">
										<span
											className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${group.tone.iconBox}`}
										>
											<Icon className="h-6 w-6" />
										</span>
										<div className="min-w-0 flex-1">
											<h2 className="text-xl font-bold tracking-tight">{group.title}</h2>
											<p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
												{group.subtitle}
											</p>
										</div>
										<span className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold ${group.tone.chip}`}>
											{group.items.length}
										</span>
									</div>

									<div
										className={`relative mt-7 grid gap-x-8 gap-y-5 border-t border-white/5 pt-7 ${
											wide ? 'md:grid-cols-2' : ''
										}`}
									>
										{group.items.map((skill, index) => (
											<div key={skill._id || index}>
												<div className="mb-2 flex items-center justify-between gap-3">
													<span className="text-sm font-medium">{skill.name}</span>
													<span className={`shrink-0 text-xs font-semibold ${group.tone.text}`}>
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
								</div>
							</section>
						</motion.div>
					);
				})}
			</div>

			{languages.length > 0 && (
				<motion.div
					variants={fadeIn('up', 0.3)}
					initial="hidden"
					animate="show"
					className="mt-6 rounded-3xl bg-gradient-to-br from-primary/50 via-secondary/30 to-accent/40 p-px shadow-2xl shadow-primary/10"
				>
					<section className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-card p-6 md:p-8">
						<div
							aria-hidden
							className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"
						/>
						<div className="relative flex items-center gap-4">
							<span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/30 bg-primary/20 text-primary">
								<Languages className="h-6 w-6" />
							</span>
							<div>
								<h2 className="text-xl font-bold tracking-tight">Languages</h2>
								<p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
									How I communicate
								</p>
							</div>
						</div>
						<div className="relative mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
							{languages.map((skill, index) => {
								const tone = cardTones[index % cardTones.length];
								const circumference = 2 * Math.PI * 34;
								return (
									<div
										key={skill._id || index}
										className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/20"
									>
										<div className="relative h-20 w-20 shrink-0">
											<svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden>
												<circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
												<circle
													cx="40"
													cy="40"
													r="34"
													fill="none"
													stroke="currentColor"
													strokeWidth="7"
													strokeLinecap="round"
													strokeDasharray={circumference}
													strokeDashoffset={circumference * (1 - Math.min(skill.level, 10) / 10)}
													className={tone.text}
												/>
											</svg>
											<span className="absolute inset-0 flex items-center justify-center text-sm font-bold">
												{skill.level}/10
											</span>
										</div>
										<p className="text-lg font-semibold">{skill.name}</p>
									</div>
								);
							})}
						</div>
					</section>
				</motion.div>
			)}

			<PageCta
				title="Need these skills on your"
				highlight="team?"
				description="Let's talk about how I can help with your next project."
			/>
		</PageFrame>
	);
}
