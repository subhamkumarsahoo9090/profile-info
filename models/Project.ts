import mongoose, { Schema, models, model } from 'mongoose';

export interface IProject {
	_id?: string;
	title: string;
	description: string;
	image?: string;
	tags: string[];
	link?: string;
	repo?: string;
	featured?: boolean;
	order?: number;
}

const ProjectSchema = new Schema<IProject>(
	{
		title: { type: String, required: true },
		description: { type: String, required: true },
		image: { type: String, default: '' },
		tags: [{ type: String }],
		link: { type: String },
		repo: { type: String },
		featured: { type: Boolean, default: false },
		order: { type: Number, default: 0 },
	},
	{ timestamps: true }
);

// Drop a stale cached model from hot reload so the optional image field applies.
if (models.Project?.schema.path('image')?.isRequired) mongoose.deleteModel('Project');

export const Project = models.Project || model<IProject>('Project', ProjectSchema);
