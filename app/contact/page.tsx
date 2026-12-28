import { getPageProfile } from '@/lib/page-data';
import { ContactContent } from './contact-content';

export const revalidate = 300;

export default async function ContactPage() {
	const { name, headline, image, email, phone, location, links } = await getPageProfile();
	return <ContactContent profile={{ name, headline, image, email, phone, location, links }} />;
}
