'use client';

import type { Ref } from 'react';
import type { ResumeData } from '@/types/resume';
import { ClassicTemplate } from '@/components/resume/templates/classic-template';
import { ModernTemplate } from '@/components/resume/templates/modern-template';
import { ExecutiveTemplate } from '@/components/resume/templates/executive-template';
import { CreativeTemplate } from '@/components/resume/templates/creative-template';
import { TimelineTemplate } from '@/components/resume/templates/timeline-template';
import { MinimalTemplate } from '@/components/resume/templates/minimal-template';
import { LavenderTemplate } from '@/components/resume/templates/lavender-template';
import { LilacTemplate } from '@/components/resume/templates/lilac-template';

export function ResumePreview({
	data,
	previewRef,
}: {
	data: ResumeData;
	previewRef?: Ref<HTMLDivElement>;
}) {
	return (
		<div
			ref={previewRef}
			id="resume-preview-sheet"
			className="bg-white text-black shadow-2xl mx-auto overflow-hidden"
			style={{
				width: '794px',
				height: '1123px',
				minHeight: '1123px',
				maxHeight: '1123px',
				padding: data.template === 'classic' ? '36px 44px' : 0,
			}}
		>
			{data.template === 'classic' && <ClassicTemplate data={data} />}
			{data.template === 'creative' && <CreativeTemplate data={data} />}
			{data.template === 'timeline' && <TimelineTemplate data={data} />}
			{data.template === 'minimal' && <MinimalTemplate data={data} />}
			{data.template === 'lavender' && <LavenderTemplate data={data} />}
			{data.template === 'lilac' && <LilacTemplate data={data} />}
			{data.template === 'modern' && <ModernTemplate data={data} />}
			{data.template === 'executive' && <ExecutiveTemplate data={data} />}
		</div>
	);
}
