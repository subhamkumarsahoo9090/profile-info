'use client';

import { Cormorant_Garamond, Open_Sans } from 'next/font/google';
import type { ResumeData } from '@/types/resume';
import { ScaleContext, useEm, useFitScale } from '@/components/resume/templates/fit-scale';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '700'], display: 'swap' });
const sans = Open_Sans({ subsets: ['latin'], weight: ['400', '600', '700'], display: 'swap' });

const TEAL = '#2F6079';
const INK = '#333333';
const MUTED = '#6B6B6B';
const GAP = 18;

function Heading({ side, children }: { side: 'left' | 'right'; children: React.ReactNode }) {
	const em = useEm();
	return (
		<div
			className={`${serif.className} relative font-bold uppercase`}
			style={{
				color: TEAL,
				fontSize: em(1.4),
				letterSpacing: em(0.22),
				lineHeight: 1.2,
				marginBottom: em(0.7),
			}}
		>
			{children}
			<span
				className="absolute rounded-full"
				style={{
					width: 8,
					height: 8,
					top: '50%',
					marginTop: -4,
					[side === 'left' ? 'right' : 'left']: -(GAP + 4),
					backgroundColor: TEAL,
				}}
			/>
		</div>
	);
}

function Bullets({ items }: { items: string[] }) {
	const em = useEm();
	return (
		<div style={{ marginTop: em(0.5) }}>
			{items.map((item, i) => (
				<div key={i} className="relative" style={{ paddingLeft: em(1.4), marginBottom: em(0.35) }}>
					<span
						className="absolute rounded-full"
						style={{ left: 0, top: em(0.5), width: em(0.4), height: em(0.4), backgroundColor: TEAL }}
					/>
					{item}
				</div>
			))}
		</div>
	);
}

export function TimelineTemplate({ data }: { data: ResumeData }) {
	const { bodyRef, fontSize, em } = useFitScale(data);

	const nameParts = data.name.trim().split(/\s+/);
	const initials = [nameParts[0], nameParts.length > 1 ? nameParts[nameParts.length - 1] : '']
		.map((part) => (part || '').charAt(0).toUpperCase())
		.join('');
	const [role, ...stack] = data.headline.split('|').map((part) => part.trim());

	const contact = [
		['phone', data.phone],
		['email', data.email],
		['address', data.location],
		['website', data.website],
	].filter(([, value]) => value);

	const section = { marginBottom: em(1.7) };

	return (
		<div
			className={`${sans.className} relative overflow-hidden bg-white`}
			style={{ width: 794, height: 1123, color: INK }}
		>
			<div
				className="absolute flex flex-col items-center justify-center text-center text-white"
				style={{ left: 32, right: 32, top: 32, height: 112, backgroundColor: TEAL }}
			>
				<div
					className={`${serif.className} font-medium uppercase`}
					style={{ fontSize: data.name.length > 22 ? 30 : 36, letterSpacing: 6, lineHeight: 1.1 }}
				>
					{data.name}
				</div>
				<div className="uppercase" style={{ fontSize: 13, letterSpacing: 1.6, marginTop: 8 }}>
					{role}
				</div>
				{stack.length > 0 && (
					<div style={{ fontSize: 10, letterSpacing: 0.8, marginTop: 3, color: '#D6E4EC' }}>
						{stack.join('  ·  ')}
					</div>
				)}
			</div>

			<div
				className="absolute"
				style={{ left: 396.5, top: 172, bottom: 36, width: 1, backgroundColor: '#D5DDE2' }}
			/>

			<div
				ref={bodyRef}
				className="absolute flex items-start overflow-hidden"
				style={{ left: 32, right: 32, top: 172, bottom: 36, fontSize, lineHeight: 1.45 }}
			>
				<ScaleContext.Provider value={fontSize}>
					<div className="text-right" style={{ width: '50%', paddingRight: GAP }}>
						<div className="flex justify-end" style={{ marginBottom: em(1.2) }}>
							<div
								className="flex items-center justify-center overflow-hidden rounded-full"
								style={{
									width: em(8),
									height: em(8),
									border: '4px solid #fff',
									boxShadow: '0 0 0 1px #D5DDE2, 0 2px 8px rgba(0,0,0,0.18)',
									backgroundColor: '#E8EFF3',
								}}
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
									<span className={`${serif.className} font-bold`} style={{ color: TEAL, fontSize: em(3) }}>
										{initials}
									</span>
								)}
							</div>
						</div>

						{data.summary && (
							<section style={section}>
								<Heading side="left">Summary</Heading>
								<div>{data.summary}</div>
							</section>
						)}

						{(data.education.length > 0 || data.achievements.length > 0) && (
							<section style={section}>
								<Heading side="left">{data.education.length > 0 ? 'Education' : 'Achievements'}</Heading>
								{data.education.map((edu, i) => (
									<div key={i} style={{ marginBottom: em(0.7) }}>
										<div style={{ color: TEAL }}>
											{[edu.startDate, edu.endDate].filter(Boolean).join(' - ')}
										</div>
										<div className="font-bold">{edu.degree}</div>
										<div>{edu.institution}</div>
										{edu.score && (
											<div style={{ color: MUTED }}>
												<span className="font-semibold">Score:</span> {edu.score}
											</div>
										)}
									</div>
								))}
								{data.achievements.length > 0 && (
									<div style={{ marginTop: em(0.9) }}>
										<div style={{ color: MUTED, marginBottom: em(0.3) }}>Awards and Honors</div>
										{data.achievements.map((item, i) => (
											<div key={i} className="relative" style={{ paddingRight: em(1.3), marginBottom: em(0.25) }}>
												{item}
												<span
													className="absolute rounded-full"
													style={{ right: 0, top: em(0.5), width: em(0.4), height: em(0.4), backgroundColor: TEAL }}
												/>
											</div>
										))}
									</div>
								)}
							</section>
						)}

						{data.skillGroups.length > 0 && (
							<section>
								<Heading side="left">Relevant Skills</Heading>
								{data.skillGroups.map((group, i) => (
									<div key={i} style={{ marginBottom: em(0.65) }}>
										<div className="flex items-center justify-end" style={{ gap: em(0.8) }}>
											<div className="font-semibold">{group.category}</div>
											{group.level ? (
												<>
													<div
														className="relative shrink-0 rounded-full"
														style={{ width: em(8), height: em(0.35), backgroundColor: '#DDE3E7' }}
													>
														<div
															className="absolute left-0 top-0 h-full rounded-full"
															style={{ width: `${group.level * 20}%`, backgroundColor: TEAL }}
														/>
													</div>
													<div className="shrink-0 font-bold" style={{ color: TEAL, width: em(2.6) }}>
														{group.level * 20}%
													</div>
												</>
											) : null}
										</div>
										<div style={{ color: MUTED, fontSize: em(0.92) }}>{group.items}</div>
									</div>
								))}
							</section>
						)}
					</div>

					<div style={{ width: '50%', paddingLeft: GAP }}>
						{contact.length > 0 && (
							<section style={section}>
								<Heading side="right">Contact</Heading>
								{contact.map(([label, value]) => (
									<div key={label} className="flex" style={{ gap: em(0.8), marginBottom: em(0.2) }}>
										<span className="shrink-0 font-bold" style={{ width: em(4) }}>
											{label}
										</span>
										<span className="min-w-0 break-words">{value}</span>
									</div>
								))}
							</section>
						)}

						{data.experiences.length > 0 && (
							<section style={section}>
								<Heading side="right">Professional Experience</Heading>
								{data.experiences.map((exp, i) => (
									<div key={i} style={{ marginBottom: em(1.1) }}>
										<div style={{ color: TEAL }}>
											{[exp.startDate, exp.endDate].filter(Boolean).join(' - ')}
										</div>
										<div className="font-bold">{exp.title}</div>
										<div>{exp.company}</div>
										<Bullets items={exp.bullets} />
									</div>
								))}
							</section>
						)}

						{data.projects.length > 0 && (
							<section>
								<Heading side="right">Projects</Heading>
								{data.projects.map((project, i) => (
									<div key={i} style={{ marginBottom: em(0.55) }}>
										<div className="font-bold">{project.name}</div>
										<div style={{ color: MUTED }}>{project.description}</div>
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
										<Heading side="right">{title}</Heading>
										<div style={{ color: MUTED }}>{text}</div>
										{title === 'Declaration' && (
											<div className="text-right font-bold" style={{ marginTop: em(0.8) }}>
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
