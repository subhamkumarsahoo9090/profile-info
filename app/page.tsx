import { HeroSection } from '@/components/home/hero-section';
import { AboutPreview } from '@/components/home/about-preview';
import { ProjectsPreview } from '@/components/home/projects-preview';
import { SkillsPreview } from '@/components/home/skills-preview';
import { ContactPreview } from '@/components/home/contact-preview';
import { getPageItems, getPageProfile } from '@/lib/page-data';

export const revalidate = 300;

export default async function Home() {
	const [profile, projects, skills] = await Promise.all([
		getPageProfile(),
		getPageItems('projects'),
		getPageItems('skills'),
	]);

	return (
		<div className="relative -mt-16 bg-[#0b111b] pt-16">
			<HeroSection profile={profile} />
			<AboutPreview profile={profile} />
			<ProjectsPreview projects={projects} />
			<SkillsPreview skills={skills} />
			<ContactPreview
				contact={{
					email: profile.email,
					phone: profile.phone,
					location: profile.location,
					links: profile.links,
				}}
			/>
		</div>
	);
}
