import { FolderGit2 } from 'lucide-react';

import { ProjectCard } from '@/components/projects/project-card';
import { SectionCta, SectionIntro } from '@/components/home/section-intro';
import { SectionBackdrop } from '@/components/home/section-backdrop';
import type { Project } from '@/lib/constants';
import { motion, staggerContainer, fadeInScale } from '@/lib/reveal';

export function ProjectsPreview({ projects }: { projects: Project[] }) {
	const previewProjects = projects.slice(0, 6);

	return (
		<section className="relative overflow-hidden py-16 md:py-24">
			<SectionBackdrop side="right" />

			<div className="container relative px-4">
				<SectionIntro
					icon={FolderGit2}
					eyebrow="My work"
					title="Featured"
					highlight="Projects"
					description="Recent live products including EZ Wealth, TechCulture, IPO Master and more."
				/>

				<motion.div
					variants={staggerContainer()}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true }}
					className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
				>
					{previewProjects.map((project, index) => (
						<motion.div key={project._id || index} variants={fadeInScale(index * 0.1)} className="flex">
							<ProjectCard project={project} index={index} />
						</motion.div>
					))}
				</motion.div>

				<div className="mt-12 flex justify-center">
					<SectionCta href="/projects">View All Projects</SectionCta>
				</div>
			</div>
		</section>
	);
}
