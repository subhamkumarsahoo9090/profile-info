'use client';

import { Poppins } from 'next/font/google';
import { Award, Briefcase, Globe, GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import type { ResumeData } from '@/types/resume';
import { ScaleContext, useEm, useFitScale } from '@/components/resume/templates/fit-scale';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap' });

const LILAC = '#A9A8D6';
const DEEP = '#8A8CC0';
const PALE = '#E6E6F2';
const INK = '#2E2E38';
const MUTED = '#5C5C6B';

function Heading({ children, inline }: { children: React.ReactNode; inline?: boolean }) {
	const em = useEm();
	return (
		<div
			className="flex items-center font-semibold uppercase"
			style={{ color: INK, fontSize: em(1.45), marginBottom: em(0.6), gap: em(0.8) }}
		>
			<span className="shrink-0">{children}</span>
			{inline && <span className="flex-1" style={{ height: 2, backgroundColor: LILAC }} />}
		</div>
	);
}

function Divider() {
	const em = useEm();
	return <div style={{ height: 2, backgroundColor: LILAC, margin: `${em(1.1)} 0` }} />;
}

function Sparkle({ size, style }: { size: string; style: React.CSSProperties }) {
	return (
		<svg viewBox="0 0 24 24" className="absolute" style={{ width: size, height: size, ...style }}>
			<path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill={DEEP} />
		</svg>
	);
}

export function LilacTemplate({ data }: { data: ResumeData }) {
	const { bodyRef, fontSize, em } = useFitScale(data);

	const nameParts = data.name.trim().split(/\s+/);
	const firstName = nameParts[0] || '';
	const lastName = nameParts.slice(1).join(' ');
	const initials = [firstName, nameParts.length > 1 ? nameParts[nameParts.length - 1] : '']
		.map((part) => part.charAt(0).toUpperCase())
		.join('');
	const [role, ...stack] = data.headline.split('|').map((part) => part.trim());
	const dates = (start: string, end: string) => [start, end].filter(Boolean).join(' – ');
	const contact = [
		{ icon: Phone, value: data.phone },
		{ icon: Mail, value: data.email },
		{ icon: Globe, value: data.website },
		{ icon: MapPin, value: data.location },
	].filter((item) => item.value);

	return (
		<div
			className={`${poppins.className} relative overflow-hidden bg-white`}
			style={{ width: 794, height: 1123, color: INK }}
		>
			<div
				ref={bodyRef}
				className="absolute flex items-start overflow-hidden"
				style={{ left: 36, right: 36, top: 30, bottom: 30, gap: 28, fontSize, lineHeight: 1.45 }}
			>
				<ScaleContext.Provider value={fontSize}>
					<div className="shrink-0" style={{ width: 236 }}>
						<div className="relative" style={{ paddingTop: 92 }}>
							<div
								className="absolute top-0 z-10 rounded-full"
								style={{ left: 30, width: 176, height: 176, padding: 10, backgroundColor: PALE }}
							>
								<div
									className="flex h-full w-full items-center justify-center overflow-hidden rounded-full"
									style={{ backgroundColor: '#fff' }}
								>
									{data.photo ? (
										// eslint-disable-next-line @next/next/no-img-element
										<img
											src={data.photo}
											alt={data.name}
											crossOrigin="anonymous"
											className="h-full w-full object-cover"
										/>
									) : (
										<span className="font-semibold" style={{ color: DEEP, fontSize: 52 }}>
											{initials}
										</span>
									)}
								</div>
								<Sparkle size="16px" style={{ left: -14, top: 34 }} />
								<Sparkle size="20px" style={{ right: 4, bottom: 22 }} />
							</div>

							<div className="overflow-hidden" style={{ borderRadius: 14, backgroundColor: PALE }}>
								<div style={{ backgroundColor: contact.length > 0 ? DEEP : PALE }}>
									<div
										className="text-white"
										style={{ backgroundColor: LILAC, padding: `100px ${em(1.8)} ${em(1.6)}`, borderRadius: '0 0 14px 14px' }}
									>
										<div className="font-semibold uppercase" style={{ fontSize: em(2.1), lineHeight: 1.1 }}>
											{firstName}
											{lastName && (
												<>
													<br />
													{lastName}
												</>
											)}
										</div>
										<div className="uppercase" style={{ fontSize: em(1.05), marginTop: em(0.6) }}>
											{role}
										</div>
									</div>
								</div>

								{contact.length > 0 && (
									<div
										className="text-white"
										style={{ padding: `${em(1.4)} ${em(1.4)} ${em(0.7)}`, borderRadius: '0 0 14px 14px', backgroundColor: DEEP }}
									>
										{contact.map(({ icon: Icon, value }) => (
											<div key={value} className="flex items-center" style={{ gap: em(0.8), marginBottom: em(0.7) }}>
												<Icon className="shrink-0" color="#fff" style={{ width: em(1.1), height: em(1.1) }} />
												<span className="min-w-0 break-words" style={{ fontSize: em(0.9) }}>
													{value}
												</span>
											</div>
										))}
									</div>
								)}

								{data.projects.length > 0 && (
									<div style={{ padding: em(1.4) }}>
										<div
											className="font-semibold uppercase"
											style={{ fontSize: em(1.3), borderBottom: `2px solid ${LILAC}`, marginBottom: em(0.7) }}
										>
											Projects
										</div>
										{data.projects.map((project, i) => (
											<div key={i} style={{ marginBottom: em(0.8) }}>
												<div className="font-semibold">{project.name}</div>
												<div style={{ color: MUTED, fontSize: em(0.9) }}>{project.description}</div>
											</div>
										))}
									</div>
								)}
							</div>
						</div>

						{data.achievements.length > 0 && (
							<section style={{ padding: `${em(1.6)} ${em(1)} 0` }}>
								<div
									className="font-semibold"
									style={{ fontSize: em(1.4), borderBottom: `2px solid ${LILAC}`, marginBottom: em(0.7) }}
								>
									Achievements
								</div>
								{data.achievements.map((item, i) => (
									<div key={i} className="flex items-start" style={{ gap: em(0.7), marginBottom: em(0.6) }}>
										<Award className="shrink-0" color={DEEP} style={{ width: em(1.2), height: em(1.2), marginTop: em(0.15) }} />
										<span>{item}</span>
									</div>
								))}
							</section>
						)}
					</div>

					<div className="min-w-0 flex-1" style={{ paddingTop: 20 }}>
						<div className="font-semibold uppercase" style={{ fontSize: em(2.3), lineHeight: 1.15 }}>
							{data.name}
						</div>
						<div className="uppercase" style={{ color: DEEP, fontSize: em(1.2) }}>
							{role}
						</div>
						{stack.length > 0 && (
							<div style={{ color: MUTED, fontSize: em(0.9) }}>{stack.join('  ·  ')}</div>
						)}

						{data.summary && (
							<section>
								<Divider />
								<Heading>About Me</Heading>
								<div>{data.summary}</div>
							</section>
						)}

						{data.skillGroups.length > 0 && (
							<section>
								<Divider />
								<Heading>Skills</Heading>
								<div className="grid grid-cols-2" style={{ gap: `${em(0.6)} ${em(1.6)}` }}>
									{data.skillGroups.map((group, i) => (
										<div key={i}>
											<div className="flex items-center" style={{ gap: em(0.8) }}>
												<div className="shrink-0 font-medium" style={{ width: group.level ? '50%' : 'auto' }}>
													{group.category}
												</div>
												{group.level ? (
													<div
														className="flex-1 overflow-hidden rounded-full"
														style={{ height: em(0.8), backgroundColor: PALE }}
													>
														<div
															className="h-full rounded-full"
															style={{ width: `${group.level * 20}%`, backgroundColor: DEEP }}
														/>
													</div>
												) : null}
											</div>
											<div style={{ color: MUTED, fontSize: em(0.9) }}>{group.items}</div>
										</div>
									))}
								</div>
							</section>
						)}

						{data.experiences.length > 0 && (
							<section>
								<Divider />
								<Heading>Experiences</Heading>
								<div className="relative" style={{ paddingLeft: em(3) }}>
									<div
										className="absolute bottom-0 top-0"
										style={{ left: em(1), width: 2, backgroundColor: LILAC }}
									/>
									{data.experiences.map((exp, i) => (
										<div key={i} className="relative" style={{ marginBottom: em(1) }}>
											<span
												className="absolute flex items-center justify-center rounded-full"
												style={{ left: em(-3), top: 0, width: em(2.1), height: em(2.1), backgroundColor: DEEP }}
											>
												<Briefcase color="#fff" style={{ width: em(1.1), height: em(1.1) }} />
											</span>
											<div className="font-semibold">
												{exp.company} {dates(exp.startDate, exp.endDate)}
											</div>
											<div style={{ color: DEEP }}>{exp.title}</div>
											<div style={{ marginTop: em(0.4) }}>
												{exp.bullets.map((bullet, bi) => (
													<div key={bi} className="relative" style={{ paddingLeft: em(1), marginBottom: em(0.2) }}>
														<span
															className="absolute rounded-full"
															style={{ left: 0, top: em(0.55), width: em(0.35), height: em(0.35), backgroundColor: LILAC }}
														/>
														{bullet}
													</div>
												))}
											</div>
										</div>
									))}
								</div>
							</section>
						)}

						{data.education.length > 0 && (
							<section style={{ marginTop: em(1.4) }}>
								<Heading inline>Education</Heading>
								{data.education.map((edu, i) => (
									<div key={i} className="flex items-start" style={{ gap: em(1), marginBottom: em(0.8) }}>
										<GraduationCap className="shrink-0" color={DEEP} style={{ width: em(2), height: em(2) }} />
										<div className="min-w-0 flex-1">
											<div className="font-semibold">{dates(edu.startDate, edu.endDate)}</div>
											<div style={{ color: MUTED }}>{edu.institution}</div>
											<div className="font-semibold">{edu.degree}</div>
										</div>
										{edu.score && (
											<div style={{ width: '40%', color: MUTED }}>Score: {edu.score}</div>
										)}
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
									<section key={title} style={{ marginTop: em(1.4) }}>
										<Heading inline>{title}</Heading>
										<div>{text}</div>
										{title === 'Declaration' && (
											<div className="text-right font-semibold" style={{ marginTop: em(0.8) }}>
												{data.name}
											</div>
										)}
									</section>
								)
						)}
					</div>
				</ScaleContext.Provider>
			</div>
		</div>
	);
}
