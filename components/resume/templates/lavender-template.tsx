'use client';

import { useId } from 'react';
import { Lato } from 'next/font/google';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { ResumeData } from '@/types/resume';
import { ScaleContext, useEm, useFitScale } from '@/components/resume/templates/fit-scale';

const lato = Lato({ subsets: ['latin'], weight: ['400', '700', '900'], display: 'swap' });

const PURPLE = '#9B7BB8';
const INK = '#3A3A3A';
const MUTED = '#666666';

function Heading({ children }: { children: React.ReactNode }) {
	const em = useEm();
	return (
		<div
			className="font-bold uppercase"
			style={{ color: PURPLE, fontSize: em(1.25), marginBottom: em(0.8) }}
		>
			{children}
		</div>
	);
}

function Bullets({ items }: { items: React.ReactNode[] }) {
	const em = useEm();
	return (
		<div style={{ marginTop: em(0.4), paddingLeft: em(0.6) }}>
			{items.map((item, i) => (
				<div key={i} className="relative" style={{ paddingLeft: em(1.1), marginBottom: em(0.3) }}>
					<span
						className="absolute rounded-full"
						style={{ left: 0, top: em(0.55), width: em(0.32), height: em(0.32), backgroundColor: INK }}
					/>
					{item}
				</div>
			))}
		</div>
	);
}

export function LavenderTemplate({ data }: { data: ResumeData }) {
	const { bodyRef, fontSize, em } = useFitScale(data);
	const glowId = `lavender-glow-${useId().replace(/:/g, '')}`;

	const [role, ...stack] = data.headline.split('|').map((part) => part.trim());
	const contact = [
		{ icon: Phone, value: data.phone },
		{ icon: MapPin, value: data.location },
		{ icon: Mail, value: data.email },
		{ icon: Globe, value: data.website },
	].filter((item) => item.value);
	const dates = (start: string, end: string) => [start, end].filter(Boolean).join(' – ');
	const section = { marginBottom: em(1.6) };

	return (
		<div
			className={`${lato.className} relative overflow-hidden bg-white`}
			style={{ width: 794, height: 1123, color: INK }}
		>
			<svg aria-hidden width="794" height="360" viewBox="0 0 794 360" className="absolute left-0 top-0">
				<defs>
					<radialGradient id={glowId} cx="1" cy="0" r="1">
						<stop offset="0" stopColor="#DCCDEB" />
						<stop offset="0.55" stopColor="#F1EBF7" />
						<stop offset="1" stopColor="#FFFFFF" />
					</radialGradient>
				</defs>
				<rect width="794" height="360" fill={`url(#${glowId})`} />
			</svg>

			<div
				ref={bodyRef}
				className="absolute overflow-hidden"
				style={{ left: 40, right: 40, top: 36, bottom: 32, fontSize, lineHeight: 1.4 }}
			>
				<ScaleContext.Provider value={fontSize}>
					<div>
						<div style={{ marginBottom: em(1.5) }}>
							<div className="font-black uppercase" style={{ color: '#2A2A2A', fontSize: em(3.6), lineHeight: 1.05 }}>
								{data.name}
							</div>
							<div className="font-bold" style={{ color: PURPLE, fontSize: em(1.45), marginTop: em(0.4) }}>
								{role}
							</div>
							{stack.length > 0 && (
								<div style={{ color: MUTED, marginTop: em(0.2) }}>{stack.join('  ·  ')}</div>
							)}
						</div>

						{data.summary && (
							<section style={{ marginBottom: em(1.1) }}>
								<Heading>Profile</Heading>
								<div>{data.summary}</div>
							</section>
						)}

						{contact.length > 0 && (
							<section className="grid grid-cols-2" style={{ ...section, gap: `${em(0.6)} ${em(2)}` }}>
								{contact.map(({ icon: Icon, value }) => (
									<div key={value} className="flex items-center" style={{ gap: em(0.6) }}>
										<span
											className="flex shrink-0 items-center justify-center rounded-full"
											style={{ width: em(1.4), height: em(1.4), backgroundColor: PURPLE }}
										>
											<Icon color="#fff" style={{ width: em(0.85), height: em(0.85) }} />
										</span>
										<span className="min-w-0 break-words">{value}</span>
									</div>
								))}
							</section>
						)}

						<div className="flex items-start" style={{ gap: em(2.4) }}>
							<div style={{ width: '66%' }}>
								{data.experiences.length > 0 && (
									<section style={section}>
										<Heading>Professional Experience</Heading>
										{data.experiences.map((exp, i) => (
											<div key={i} style={{ marginBottom: em(1) }}>
												<div className="flex justify-between" style={{ gap: em(1) }}>
													<div className="font-bold" style={{ color: PURPLE, fontSize: em(1.1) }}>
														{exp.title}
													</div>
													<div className="shrink-0">{dates(exp.startDate, exp.endDate)}</div>
												</div>
												<div>{exp.company}</div>
												<Bullets items={exp.bullets} />
											</div>
										))}
									</section>
								)}

								{data.projects.length > 0 && (
									<section style={section}>
										<Heading>Projects</Heading>
										<Bullets
											items={data.projects.map((project, i) => (
												<span key={i}>
													<span className="font-bold">{project.name}</span>
													{project.description && ` — ${project.description}`}
												</span>
											))}
										/>
									</section>
								)}

								{data.education.length > 0 && (
									<section>
										<Heading>Education</Heading>
										{data.education.map((edu, i) => (
											<div key={i} style={{ marginBottom: em(0.7) }}>
												<div className="flex justify-between" style={{ gap: em(1) }}>
													<div className="font-bold" style={{ color: PURPLE, fontSize: em(1.1) }}>
														{edu.degree}
													</div>
													<div className="shrink-0">{dates(edu.startDate, edu.endDate)}</div>
												</div>
												<div className="font-bold">{edu.institution}</div>
												{edu.score && <div>Score: {edu.score}</div>}
											</div>
										))}
									</section>
								)}

								{(
									[
										['Hobbies', data.hobbies],
										['Declaration', data.declaration],
									] as const
								).map(
									([title, text]) =>
										text && (
											<section key={title} style={{ marginTop: em(1.6) }}>
												<Heading>{title}</Heading>
												<div>{text}</div>
												{title === 'Declaration' && (
													<div className="text-right font-bold" style={{ marginTop: em(0.8) }}>
														{data.name}
													</div>
												)}
											</section>
										)
								)}
							</div>

							<div className="min-w-0 flex-1">
								{data.skillGroups.length > 0 && (
									<section style={section}>
										<Heading>Key Skills</Heading>
										{data.skillGroups.map((group, i) => (
											<div key={i} style={{ marginBottom: em(0.9) }}>
												<div className="font-bold">{group.category}</div>
												{group.level ? (
													<div className="flex items-center" style={{ gap: em(0.8), margin: `${em(0.3)} 0` }}>
														<div className="relative flex-1" style={{ height: em(0.2), backgroundColor: '#D9D9D9' }}>
															<div
																className="absolute left-0 top-0 h-full"
																style={{ width: `${group.level * 20}%`, backgroundColor: PURPLE }}
															>
																<span
																	className="absolute rounded-full"
																	style={{
																		width: em(0.6),
																		height: em(0.6),
																		right: em(-0.3),
																		top: em(-0.2),
																		backgroundColor: PURPLE,
																	}}
																/>
															</div>
														</div>
														<span className="shrink-0 text-right" style={{ color: MUTED, fontSize: em(0.85), width: em(2.6) }}>
															{group.level * 20}%
														</span>
													</div>
												) : null}
												<div style={{ color: MUTED, fontSize: em(0.92) }}>{group.items}</div>
											</div>
										))}
									</section>
								)}

								{data.achievements.length > 0 && (
									<section>
										<Heading>Achievements</Heading>
										<Bullets items={data.achievements} />
									</section>
								)}
							</div>
						</div>
					</div>
				</ScaleContext.Provider>
			</div>
		</div>
	);
}
