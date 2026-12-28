'use client';

import { Poppins } from 'next/font/google';
import type { ResumeData } from '@/types/resume';
import { ScaleContext, useEm, useFitScale } from '@/components/resume/templates/fit-scale';

const poppins = Poppins({
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
	display: 'swap',
});

const YELLOW = '#FFC04D';
const DARK = '#333333';
const GOLD = '#E9B949';
const TEXT = '#EDEDED';

function Heading({ children }: { children: React.ReactNode }) {
	const em = useEm();
	return (
		<h2
			className="font-bold uppercase"
			style={{ color: GOLD, fontSize: em(1.45), letterSpacing: em(0.09), margin: `0 0 ${em(0.45)}` }}
		>
			{children}
		</h2>
	);
}

function Bullets({ items }: { items: string[] }) {
	const em = useEm();
	return (
		<ul className="list-disc" style={{ padding: `0 0 0 ${em(1.3)}`, margin: `${em(0.35)} 0 0` }}>
			{items.map((item, i) => (
				<li key={i} style={{ marginBottom: em(0.2) }}>
					{item}
				</li>
			))}
		</ul>
	);
}

export function CreativeTemplate({ data }: { data: ResumeData }) {
	const { bodyRef, fontSize, em } = useFitScale(data);

	const nameParts = data.name.trim().split(/\s+/);
	const firstName = nameParts[0] || '';
	const lastName = nameParts.slice(1).join(' ');
	const initials = [firstName, nameParts.length > 1 ? nameParts[nameParts.length - 1] : '']
		.map((part) => part.charAt(0).toUpperCase())
		.join('');

	const [role, ...stack] = data.headline.split('|').map((part) => part.trim());
	const nameSize = Math.max(firstName.length, lastName.length) > 11 ? 42 : 54;

	const contact = [data.phone, data.website, data.email, data.location].filter(Boolean);

	return (
		<div
			className={`${poppins.className} relative overflow-hidden`}
			style={{ width: 794, height: 1123, backgroundColor: YELLOW }}
		>
			<svg
				aria-hidden
				width="794"
				height="1123"
				viewBox="0 0 794 1123"
				className="absolute inset-0"
			>
				<path
					d="M0 250 H470 C640 250 740 320 794 420 V1123 H60 C25 1060 0 1000 0 930 Z"
					fill={DARK}
				/>
			</svg>

			<header className="absolute left-0 top-0" style={{ width: 794, height: 250 }}>
				<div
					className="absolute flex flex-col items-end justify-center text-right"
					style={{ left: 36, top: 0, width: 430, height: 250 }}
				>
					<h1 className="font-bold" style={{ color: '#111', fontSize: nameSize, lineHeight: 1.08, margin: 0 }}>
						{firstName}
						{lastName && (
							<>
								<br />
								{lastName}
							</>
						)}
					</h1>
					<div
						className="font-medium"
						style={{ color: '#5f5a52', fontSize: 19, letterSpacing: 1.9, marginTop: 10 }}
					>
						{role}
					</div>
					{stack.length > 0 && (
						<div style={{ color: '#5f5a52', fontSize: 11.5, letterSpacing: 0.7, marginTop: 4 }}>
							{stack.join('  ·  ')}
						</div>
					)}
				</div>

				<div
					className="absolute flex items-center justify-center rounded-full"
					style={{ right: -18, top: -26, width: 290, height: 290, backgroundColor: DARK }}
				>
					<div
						className="flex items-center justify-center overflow-hidden rounded-full"
						style={{ width: 214, height: 214, backgroundColor: YELLOW }}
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
							<span className="font-bold" style={{ color: DARK, fontSize: 76 }}>
								{initials}
							</span>
						)}
					</div>
				</div>
			</header>

			<div
				ref={bodyRef}
				className="absolute flex items-start overflow-hidden"
				style={{
					left: 44,
					top: 278,
					width: 710,
					height: 815,
					gap: 28,
					color: TEXT,
					fontSize,
					lineHeight: 1.45,
				}}
			>
				<ScaleContext.Provider value={fontSize}>
					<div style={{ width: '39%' }}>
						{data.summary && (
							<section style={{ marginBottom: em(1.6) }}>
								<Heading>About Me</Heading>
								<div>{data.summary}</div>
							</section>
						)}
	
						{data.skillGroups.length > 0 && (
							<section style={{ marginBottom: em(1.6) }}>
								<Heading>Skills</Heading>
								{data.skillGroups.map((group, i) => (
									<div key={i} style={{ marginBottom: em(0.6) }}>
										<div className="flex items-center justify-between" style={{ gap: em(0.8) }}>
											<div className="font-semibold" style={{ color: '#fff' }}>
												{group.category}
											</div>
											{group.level ? (
												<div className="flex shrink-0" style={{ gap: em(0.3) }}>
													{[1, 2, 3, 4, 5].map((dot) => (
														<span
															key={dot}
															className="rounded-full"
															style={{
																width: em(0.75),
																height: em(0.75),
																backgroundColor: dot <= group.level! ? GOLD : '#D9D9D9',
															}}
														/>
													))}
												</div>
											) : null}
										</div>
										<div style={{ color: '#CFCFCF', fontSize: em(0.92) }}>{group.items}</div>
									</div>
								))}
							</section>
						)}
	
						{data.achievements.length > 0 && (
							<section style={{ marginBottom: em(1.6) }}>
								<Heading>Achievements</Heading>
								<Bullets items={data.achievements} />
							</section>
						)}
	
						{contact.length > 0 && (
							<section>
								<Heading>Contact</Heading>
								{contact.map((item) => (
									<div key={item} className="break-words">
										{item}
									</div>
								))}
							</section>
						)}
					</div>
	
					<div style={{ width: '61%', paddingTop: 44 }}>
						{data.education.length > 0 && (
							<section style={{ marginBottom: em(1.6) }}>
								<Heading>Education</Heading>
								{data.education.map((edu, i) => (
									<div key={i} style={{ marginBottom: em(0.7) }}>
										<div className="font-semibold uppercase" style={{ color: '#fff' }}>
											{edu.institution}
										</div>
										<div>
											{[
												[edu.startDate, edu.endDate].filter(Boolean).join(' - '),
												[edu.degree, edu.score].filter(Boolean).join(', '),
											]
												.filter(Boolean)
												.join(' | ')}
										</div>
									</div>
								))}
							</section>
						)}
	
						{data.experiences.length > 0 && (
							<section style={{ marginBottom: em(1.6) }}>
								<Heading>Experience</Heading>
								{data.experiences.map((exp, i) => (
									<div key={i} style={{ marginBottom: em(1.1) }}>
										<div className="font-semibold uppercase" style={{ color: '#fff' }}>
											{exp.company}
										</div>
										<div className="font-medium uppercase" style={{ color: '#fff' }}>
											{exp.title}
										</div>
										<div style={{ color: GOLD, fontSize: em(0.9) }}>
											{[exp.startDate, exp.endDate].filter(Boolean).join(' - ')}
										</div>
										<Bullets items={exp.bullets} />
									</div>
								))}
							</section>
						)}
	
						{data.projects.length > 0 && (
							<section>
								<Heading>Projects</Heading>
								{data.projects.map((project, i) => (
									<div key={i} style={{ marginBottom: em(0.45) }}>
										<span className="font-semibold uppercase" style={{ color: '#fff' }}>
											{project.name}
										</span>
										<span style={{ color: '#CFCFCF' }}> — {project.description}</span>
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
										<Heading>{title}</Heading>
										<div style={{ color: '#CFCFCF' }}>{text}</div>
										{title === 'Declaration' && (
											<div className="text-right font-semibold" style={{ color: '#fff', marginTop: em(0.8) }}>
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
