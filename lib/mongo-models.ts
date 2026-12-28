import { connectDB } from '@/lib/db';
import { Project } from '@/models/Project';
import { Experience } from '@/models/Experience';
import { Education } from '@/models/Education';
import { Skill } from '@/models/Skill';
import { Certificate } from '@/models/Certificate';
import { BlogPost } from '@/models/BlogPost';
import { Profile } from '@/models/Profile';
import { Resume } from '@/models/Resume';

export { connectDB, Profile, Resume };

export const modelMap = {
	projects: Project,
	experiences: Experience,
	education: Education,
	skills: Skill,
	certificates: Certificate,
	blogs: BlogPost,
} as const;
