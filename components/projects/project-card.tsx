import { ArrowUpRight, Github } from 'lucide-react';

import { ProjectPreview } from '@/components/projects/project-preview';
import type { Project } from '@/lib/constants';

const tones = [
	{
		border: 'from-primary/60 via-white/10 to-primary/20',
		tag: 'border-primary/30 bg-primary/10 text-primary',
		link: 'bg-primary/20 text-primary hover:bg-primary hover:text-white',
	},
	{
		border: 'from-secondary/60 via-white/10 to-secondary/20',
		tag: 'border-secondary/30 bg-secondary/20 text-violet-300',
		link: 'bg-secondary/20 text-violet-300 hover:bg-secondary hover:text-white',
	},
	{
		border: 'from-accent/60 via-white/10 to-accent/20',
		tag: 'border-accent/30 bg-accent/10 text-accent',
		link: 'bg-accent/20 text-accent hover:bg-accent hover:text-accent-foreground',
	},
];

export function ProjectCard({
	project,
	index,
	priority = false,
}: {
	project: Project;
	index: number;
	priority?: boolean;
}) {
	const tone = tones[index % tones.length];
	return (
		<article
			className={`group w-full rounded-3xl bg-gradient-to-br p-px shadow-xl shadow-black/20 transition-transform duration-300 hover:-translate-y-1.5 ${tone.border}`}
		>
			<div className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-card">
				<div className="relative h-60 w-full overflow-hidden bg-card">
					<ProjectPreview link={project.link} title={project.title} priority={priority} />
					{project.link && (
						<a
							href={project.link}
							target="_blank"
							rel="noreferrer"
							tabIndex={-1}
							aria-hidden
							className="absolute inset-0"
						/>
					)}
					<div className="pointer-events-none absolute inset-x-0 -bottom-px h-16 bg-gradient-to-t from-card to-transparent" />
					<span className="pointer-events-none absolute bottom-3 left-4 rounded-full border border-white/10 bg-background/80 px-2.5 py-1 text-xs font-semibold backdrop-blur-md">
						{String(index + 1).padStart(2, '0')}
					</span>
					{project.link && (
						<span className="pointer-events-none absolute bottom-3 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-background/80 px-2.5 py-1 text-xs font-medium backdrop-blur-md">
							<span className="h-1.5 w-1.5 rounded-full bg-primary" />
							Live
						</span>
					)}
				</div>

				<div className="relative z-10 -mt-1 flex flex-grow flex-col bg-card p-6 pt-4">
					<h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
					<p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
					<div className="mt-4 flex flex-wrap gap-2">
						{project.tags?.map((tag, tagIndex) => (
							<span
								key={tagIndex}
								className={`rounded-full border px-2.5 py-1 text-xs font-medium ${tone.tag}`}
							>
								{tag}
							</span>
						))}
					</div>

					{(project.link || project.repo) && (
						<div className="mt-auto pt-6">
							<div className="flex gap-2 border-t border-white/5 pt-5">
								{project.link && (
									<a
										href={project.link}
										target="_blank"
										rel="noreferrer"
										className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${tone.link}`}
									>
										View Live
										<ArrowUpRight className="h-4 w-4" />
									</a>
								)}
								{project.repo && (
									<a
										href={project.repo}
										target="_blank"
										rel="noreferrer"
										className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold transition-colors hover:border-white/30 hover:bg-white/10"
									>
										<Github className="h-4 w-4" />
										Repo
									</a>
								)}
							</div>
						</div>
					)}
				</div>
			</div>
		</article>
	);
}
