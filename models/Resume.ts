import mongoose, { Schema, models, model } from 'mongoose';
import type { ResumeData } from '@/types/resume';

const ResumeSchema = new Schema<ResumeData>(
	{
		template: {
			type: String,
			enum: ['classic', 'creative', 'timeline', 'minimal', 'lavender', 'lilac', 'modern', 'executive'],
			default: 'classic',
		},
		name: { type: String, required: true },
		headline: { type: String, required: true },
		location: { type: String, default: '' },
		phone: { type: String, default: '' },
		email: { type: String, default: '' },
		website: { type: String, default: '' },
		photo: { type: String, default: '' },
		summary: { type: String, default: '' },
		skillGroups: [
			{
				category: String,
				items: String,
				level: Number,
			},
		],
		experiences: [
			{
				title: String,
				company: String,
				startDate: String,
				endDate: String,
				bullets: [String],
			},
		],
		projects: [
			{
				name: String,
				description: String,
			},
		],
		education: [
			{
				degree: String,
				institution: String,
				startDate: String,
				endDate: String,
				score: String,
			},
		],
		achievements: [{ type: String }],
		hobbies: { type: String, default: '' },
		declaration: { type: String, default: '' },
	},
	{ timestamps: true }
);

// Drop a stale cached model from hot reload so newer fields are saved.
if (models.Resume && !models.Resume.schema.path('declaration')) mongoose.deleteModel('Resume');

export const Resume = models.Resume || model<ResumeData>('Resume', ResumeSchema);

const ClientResumeSchema: Schema = ResumeSchema.clone();
ClientResumeSchema.path('name', { type: String, default: '' });
ClientResumeSchema.path('headline', { type: String, default: '' });
ClientResumeSchema.path('owner', { type: String, default: '', index: true });

// Drop a stale cached model from hot reload so the owner field is saved.
if (models.ClientResume && !models.ClientResume.schema.path('declaration')) mongoose.deleteModel('ClientResume');

export const ClientResume =
	models.ClientResume || model<ResumeData & { owner?: string }>('ClientResume', ClientResumeSchema);
