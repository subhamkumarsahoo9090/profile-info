'use client';

import { useRef, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const MAX_INPUT_BYTES = 10 * 1024 * 1024;
const MAX_DIMENSION = 1200;
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp'];

async function compressImage(file: File) {
	const url = URL.createObjectURL(file);
	try {
		const img = new window.Image();
		img.src = url;
		await img.decode();
		const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height));
		const canvas = document.createElement('canvas');
		canvas.width = Math.round(img.width * scale);
		canvas.height = Math.round(img.height * scale);
		const ctx = canvas.getContext('2d');
		if (!ctx) throw new Error('Canvas unavailable');
		ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
		const webp = canvas.toDataURL('image/webp', 0.82);
		if (webp.startsWith('data:image/webp')) return webp;
		ctx.globalCompositeOperation = 'destination-over';
		ctx.fillStyle = '#fff';
		ctx.fillRect(0, 0, canvas.width, canvas.height);
		return canvas.toDataURL('image/jpeg', 0.82);
	} finally {
		URL.revokeObjectURL(url);
	}
}

export function ImageUploadField({
	label,
	value,
	onChange,
}: {
	label: string;
	value: string;
	onChange: (value: string) => void;
}) {
	const inputRef = useRef<HTMLInputElement>(null);
	const [processing, setProcessing] = useState(false);
	const isUploaded = value.startsWith('data:image/');

	async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0];
		e.target.value = '';
		if (!file) return;
		if (!ACCEPTED.includes(file.type)) {
			toast.error('Please choose a JPG, PNG or WebP image');
			return;
		}
		if (file.size > MAX_INPUT_BYTES) {
			toast.error('Image must be smaller than 10 MB');
			return;
		}
		setProcessing(true);
		try {
			onChange(await compressImage(file));
			toast.success('Image added. Click Save Profile to apply it.');
		} catch {
			toast.error('Could not read that image');
		} finally {
			setProcessing(false);
		}
	}

	return (
		<div className="space-y-2 md:col-span-2">
			<Label>{label}</Label>
			<div className="flex flex-col gap-4 rounded-lg border border-white/10 bg-black/20 p-4 sm:flex-row sm:items-center">
				<div className="flex h-32 w-40 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-black/30">
					{value ? (
						// eslint-disable-next-line @next/next/no-img-element
						<img src={value} alt="Profile preview" className="h-full w-full object-cover" />
					) : (
						<ImagePlus className="h-8 w-8 text-slate-500" />
					)}
				</div>
				<div className="min-w-0 flex-1 space-y-3">
					<div className="flex flex-wrap gap-2">
						<Button
							type="button"
							variant="outline"
							size="sm"
							disabled={processing}
							onClick={() => inputRef.current?.click()}
						>
							<ImagePlus className="mr-2 h-4 w-4" />
							{processing ? 'Processing...' : value ? 'Change Image' : 'Upload Image'}
						</Button>
						<input
							ref={inputRef}
							type="file"
							accept={ACCEPTED.join(',')}
							className="hidden"
							onChange={handleFile}
						/>
						{value && (
							<Button
								type="button"
								variant="ghost"
								size="sm"
								className="text-red-300"
								onClick={() => onChange('')}
							>
								<Trash2 className="mr-2 h-4 w-4" />
								Remove
							</Button>
						)}
					</div>
					<Input
						value={isUploaded ? '' : value}
						placeholder={isUploaded ? 'Uploaded image in use, or paste a URL' : 'Or paste an image URL'}
						onChange={(e) => onChange(e.target.value)}
						className="bg-black/30 border-white/10"
					/>
					<p className="text-xs text-slate-400">JPG, PNG or WebP up to 10 MB.</p>
				</div>
			</div>
		</div>
	);
}
