import { Schema, models, model } from 'mongoose';

export interface ISiteMemory {
	_id?: string;
	name: string;
	url: string;
	adminId?: string;
	password?: string;
	notes?: string;
	createdAt?: Date;
	updatedAt?: Date;
}

const SiteMemorySchema = new Schema<ISiteMemory>(
	{
		name: { type: String, required: true, trim: true },
		url: { type: String, required: true, trim: true },
		adminId: { type: String, default: '', trim: true },
		password: { type: String, default: '' },
		notes: { type: String, default: '' },
	},
	{ timestamps: true }
);

export const SiteMemory = models.SiteMemory || model<ISiteMemory>('SiteMemory', SiteMemorySchema);
