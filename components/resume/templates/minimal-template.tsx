'use client';

import { Courier_Prime, Roboto } from 'next/font/google';
import type { ResumeData } from '@/types/resume';
import { ScaleContext, useEm, useFitScale } from '@/components/resume/templates/fit-scale';

const sans = Roboto({ subsets: ['latin'], weight: ['400', '500', '700'], display: 'swap' });
const mono = Courier_Prime({ subsets: ['latin'], weight: ['400', '700'], display: 'swap' });

const NAVY = '#2F4A6D';
const BLUE = '#6F9CCB';
const DOT = '#B9D2EC';
const INK = '#444444';
const SIDEBAR = 262;

function Heading({ children }: { children: React.ReactNode }) {
	const em = useEm();
	return (
		<div
			className="font-bold uppercase"
			style={{ color: NAVY, fontSize: em(1.2), letterSpacing: em(0.08), marginBottom: em(0.8) }}
		>
			{children}
		</div>
	);
}

function Title({ children }: { children: React.ReactNode }) {
	const em = useEm();
	return (
		<div className={`${mono.className} font-bold uppercase`} style={{ color: '#2B2B2B', fontSize: em(1.05) }}>
			{children}
		</div>
	);
}

function Bullets({ items }: { items: React.ReactNode[] }) {
	const em = useEm();
	return (
		<div style={{ marginTop: em(0.45) }}>
			{items.map((item, i) => (
				<div key={i} className="relative" style={{ paddingLeft: em(1.2), marginBottom: em(0.35) }}>
					<span
						className="absolute rounded-full"
						style={{ left: 0, top: em(0.5), width: em(0.45), height: em(0.45), backgroundColor: DOT }}
					/>
					{item}
				</div>
			))}
		</div>
	);
}

export function MinimalTemplate({ data }: { data: ResumeData }) {
	const { bodyRef, fontSize, em } = useFitScale(data);

	const nameParts = data.name.trim().split(/\s+/);
	const firstName = nameParts[0] || '';
	const lastName = nameParts.slice(1).join(' ');
	const initials = [firstName, nameParts.length > 1 ? nameParts[nameParts.length - 1] : '']
		.map((part) => part.charAt(0).toUpperCase())
		.join('');
	const [role, ...stack] = data.headline.split('|').map((part) => part.trim());
	const contact = [data.phone, data.email, data.location, data.website].filter(Boolean);
	const dates = (start: string, end: string) => [start, end].filter(Boolean).join(' - ');
	const section = { marginBottom: em(1.8) };

	return (
		<div
			className={`${sans.className} relative overflow-hidden bg-white`}
			style={{ width: 794, height: 1123, color: INK }}
		>
			<div
				className="absolute inset-y-0 left-0"
				style={{ width: SIDEBAR, backgroundColor: '#F8FAFC' }}
			/>
			<div
				className="absolute inset-y-0"
				style={{
					left: SIDEBAR,
					width: 10,
					backgroundImage: 'linear-gradient(to right, #E9EDF2, #FFFFFF)',
				}}
			/>

			<div
				ref={bodyRef}
				className="absolute flex items-start overflow-hidden"
				style={{ left: 0, right: 0, top: 40, bottom: 36, fontSize, lineHeight: 1.5 }}
			>
				<ScaleContext.Provider value={fontSize}>
					<div className="shrink-0" style={{ width: SIDEBAR, padding: '0 28px 0 36px' }}>
						<div
							className="flex items-center justify-center overflow-hidden"
							style={{
								width: em(9),
								height: em(9),
								borderRadius: 8,
								backgroundColor: '#C9DCF0',
								boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
								marginBottom: em(1.6),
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
								<span className="font-bold" style={{ color: NAVY, fontSize: em(3.2) }}>
									{initials}
								</span>
							)}
						</div>

						{contact.length > 0 && (
							<section style={section}>
								{contact.map((item) => (
									<div key={item} className="break-words" style={{ color: BLUE, marginBottom: em(0.3) }}>
										{item}
									</div>
								))}
							</section>
						)}

						{data.summary && (
							<section style={section}>
								<Heading>Profile</Heading>
								<div>{data.summary}</div>
							</section>
						)}

						{data.education.length > 0 && (
							<section style={section}>
								<Heading>Education</Heading>
								{data.education.map((edu, i) => (
									<div key={i} style={{ marginBottom: em(0.8) }}>
										<div style={{ color: BLUE }}>{edu.institution}</div>
										<Title>{edu.degree}</Title>
										<div style={{ color: BLUE }}>{dates(edu.startDate, edu.endDate)}</div>
										{edu.score && <div>Score: {edu.score}</div>}
									</div>
								))}
							</section>
						)}

						{data.skillGroups.length > 0 && (
							<section>
								<Heading>Skills</Heading>
								<Bullets
									items={data.skillGroups.map((group, i) => (
										<span key={i}>
											<span className="font-medium" style={{ color: '#2B2B2B' }}>
												{group.category}
											</span>
											{group.items && ` (${group.items})`}
										</span>
									))}
								/>
							</section>
						)}
					</div>

					<div className="min-w-0 flex-1" style={{ padding: '0 40px 0 30px' }}>
						<div style={{ marginBottom: em(2.2) }}>
							<div
								className="font-bold uppercase"
								style={{ color: '#222', fontSize: em(3.4), lineHeight: 1.05, letterSpacing: em(0.05) }}
							>
								{firstName}
								{lastName && (
									<>
										<br />
										{lastName}
									</>
								)}
							</div>
							<div
								className={`${mono.className} uppercase`}
								style={{ color: BLUE, fontSize: em(1.25), marginTop: em(0.6) }}
							>
								{role}
							</div>
							{stack.length > 0 && (
								<div className={mono.className} style={{ color: BLUE, fontSize: em(0.95) }}>
									{stack.join(' | ')}
								</div>
							)}
						</div>

						{data.experiences.length > 0 && (
							<section style={section}>
								<Heading>Experience</Heading>
								{data.experiences.map((exp, i) => (
									<div key={i} style={{ marginBottom: em(1.1) }}>
										<div style={{ color: BLUE }}>{exp.company}</div>
										<Title>{exp.title}</Title>
										<div style={{ color: BLUE }}>{dates(exp.startDate, exp.endDate)}</div>
										<Bullets items={exp.bullets} />
									</div>
								))}
							</section>
						)}

						{data.projects.length > 0 && (
							<section style={section}>
								<Heading>Projects</Heading>
								{data.projects.map((project, i) => (
									<div key={i} style={{ marginBottom: em(0.7) }}>
										<Title>{project.name}</Title>
										<Bullets items={[project.description]} />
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

						{(
							[
								['Hobbies', data.hobbies],
								['Declaration', data.declaration],
							] as const
						).map(
							([title, text]) =>
								text && (
									<section key={title} style={{ marginTop: em(1.8) }}>
										<Heading>{title}</Heading>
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
