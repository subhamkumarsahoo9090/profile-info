'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { ProjectCard } from '@/components/projects/project-card';
import type { Project } from '@/lib/constants';
import { motion, fadeInScale } from '@/lib/reveal';

export function ProjectsGrid({ projects }: { projects: Project[] }) {
	const [tag, setTag] = useState<string | null>(null);
	const [query, setQuery] = useState('');

	const tags = useMemo(() => {
		const counts = new Map<string, number>();
		projects.forEach((project) =>
			project.tags?.forEach((item) => counts.set(item, (counts.get(item) || 0) + 1))
		);
		return [...counts.entries()]
			.filter(([, count]) => count > 1)
			.sort((a, b) => b[1] - a[1])
			.slice(0, 8)
			.map(([name]) => name);
	}, [projects]);

	const term = query.trim().toLowerCase();
	const visible = projects
		.map((project, index) => ({ project, index }))
		.filter(({ project }) => {
			if (tag && !project.tags?.includes(tag)) return false;
			if (!term) return true;
			return [project.title, project.description, ...(project.tags || [])]
				.join(' ')
				.toLowerCase()
				.includes(term);
		});

	const chip = (active: boolean) =>
		`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
			active
				? 'border-primary/60 bg-primary/20 text-primary'
				: 'border-white/10 bg-white/[0.04] text-muted-foreground hover:border-primary/40 hover:text-foreground'
		}`;

	return (
		<div className="mt-10">
			<div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-card/80 p-4 backdrop-blur lg:flex-row lg:items-center">
				<div className="relative lg:w-72 lg:shrink-0">
					<Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
					<Input
						type="search"
						aria-label="Search projects"
						placeholder="Search projects..."
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						className="h-11 rounded-xl border-white/10 bg-white/[0.04] pl-11 text-sm focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-0"
					/>
				</div>
				<div className="flex flex-wrap gap-2">
					<button type="button" aria-pressed={!tag} onClick={() => setTag(null)} className={chip(!tag)}>
						All
					</button>
					{tags.map((item) => (
						<button
							key={item}
							type="button"
							aria-pressed={tag === item}
							onClick={() => setTag(tag === item ? null : item)}
							className={chip(tag === item)}
						>
							{item}
						</button>
					))}
				</div>
			</div>

			{visible.length > 0 ? (
				<div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{visible.map(({ project, index }, position) => (
						<motion.div
							key={project._id || index}
							variants={fadeInScale(position * 0.1)}
							initial="hidden"
							animate="show"
							className="flex"
						>
							<ProjectCard project={project} index={index} priority={position < 3} />
						</motion.div>
					))}
				</div>
			) : (
				<div className="mx-auto mt-8 max-w-md rounded-3xl border border-white/10 bg-card p-10 text-center">
					<p className="font-semibold">No projects found</p>
					<p className="mt-1 text-sm text-muted-foreground">Try a different search or filter.</p>
					<button
						type="button"
						onClick={() => {
							setTag(null);
							setQuery('');
						}}
						className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-primary/20 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
					>
						<X className="h-4 w-4" />
						Clear filters
					</button>
				</div>
			)}
		</div>
	);
}
