import { Code2, FolderGit2, Globe, Layers } from 'lucide-react';

import { PageCta, PageFrame, StatCards } from '@/components/layout/page-frame';
import { getPageItems } from '@/lib/page-data';
import { ProjectsGrid } from './projects-grid';

export const revalidate = 300;

export default async function ProjectsPage() {
	const projects = await getPageItems('projects');
	const live = projects.filter((project) => project.link).length;
	const tags = new Set(projects.flatMap((project) => project.tags || [])).size;

	return (
		<PageFrame
			icon={FolderGit2}
			eyebrow="My work"
			title="Selected"
			highlight="Projects"
			description="Recent production work across fintech, enterprise portals, AI products and mobile platforms."
		>
			<StatCards
				stats={[
					{ icon: Layers, value: projects.length, label: 'Projects' },
					{ icon: Globe, value: live, label: 'Live websites' },
					{ icon: Code2, value: tags, label: 'Tech & domains' },
				]}
			/>
			<ProjectsGrid projects={projects} />
			<PageCta
				title="Have a project in"
				highlight="mind?"
				description="Let's build something great together."
			/>
		</PageFrame>
	);
}
