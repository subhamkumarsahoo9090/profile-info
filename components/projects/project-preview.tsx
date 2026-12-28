'use client';

import { useEffect, useRef, useState } from 'react';
import { Globe, Lock, MonitorSmartphone } from 'lucide-react';

import { projectPreviewSrc, siteHost } from '@/lib/project-preview';
import { cn } from '@/lib/utils';

const MAX_RETRIES = 2;

export function ProjectPreview({
	link,
	title,
	priority = false,
	className,
}: {
	link?: string;
	title: string;
	priority?: boolean;
	className?: string;
}) {
	const src = projectPreviewSrc(link);
	const host = siteHost(link);
	const rootRef = useRef<HTMLDivElement>(null);
	const [visible, setVisible] = useState(priority);
	const [image, setImage] = useState<string | null>(null);
	const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>(src ? 'loading' : 'failed');

	useEffect(() => {
		if (visible || !rootRef.current) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) setVisible(true);
			},
			{ rootMargin: '400px' }
		);
		observer.observe(rootRef.current);
		return () => observer.disconnect();
	}, [visible]);

	useEffect(() => {
		if (!src || !visible) return;
		const controller = new AbortController();
		let objectUrl: string | null = null;

		(async () => {
			for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
				try {
					const res = await fetch(src, { signal: controller.signal });
					if (res.status === 503) continue;
					if (!res.ok) break;
					const blob = await res.blob();
					if (controller.signal.aborted) return;
					objectUrl = URL.createObjectURL(blob);
					setImage(objectUrl);
					setStatus('ready');
					return;
				} catch {
					if (controller.signal.aborted) return;
				}
			}
			if (!controller.signal.aborted) setStatus('failed');
		})();

		return () => {
			controller.abort();
			if (objectUrl) URL.revokeObjectURL(objectUrl);
		};
	}, [src, visible]);

	return (
		<div ref={rootRef} className={cn('absolute inset-0 flex flex-col bg-muted', className)}>
			<div className="flex h-8 shrink-0 items-center gap-3 border-b border-white/10 bg-background/90 px-3">
				<span aria-hidden className="flex gap-1.5">
					<span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
					<span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
					<span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
				</span>
				<span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-muted-foreground">
					{host ? <Lock className="h-3 w-3 shrink-0" /> : <MonitorSmartphone className="h-3 w-3 shrink-0" />}
					<span className="truncate">{host || title}</span>
				</span>
			</div>

			<div className="relative flex-1 overflow-hidden bg-gradient-to-br from-primary/20 via-card to-secondary/20">
				{status !== 'ready' && (
					<div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
						<span
							className={cn(
								'flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-primary',
								status === 'loading' && 'animate-pulse motion-reduce:animate-none'
							)}
						>
							{host ? <Globe className="h-6 w-6" /> : <MonitorSmartphone className="h-6 w-6" />}
						</span>
						<p className="text-sm font-semibold">{title}</p>
						<p className="text-xs text-muted-foreground">
							{status === 'loading'
								? 'Loading website preview...'
								: host
									? 'Website preview unavailable'
									: 'Project showcase'}
						</p>
					</div>
				)}
				{image && (
					// eslint-disable-next-line @next/next/no-img-element
					<img
						src={image}
						alt={`${title} website homepage`}
						decoding="async"
						className="absolute inset-0 h-full w-full origin-top object-cover object-top transition-transform duration-700 animate-in fade-in group-hover:scale-105"
					/>
				)}
			</div>
		</div>
	);
}
