import { ResumeBuilder } from '@/components/resume/resume-builder';

export default async function ClientResumePage({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params;
	return <ResumeBuilder key={id} clientId={id} />;
}
