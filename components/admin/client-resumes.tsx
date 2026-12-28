'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Copy, FileText, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import type { ResumeData } from '@/types/resume';

type ClientResume = Partial<ResumeData> & { _id: string; updatedAt?: string };

export function ClientResumes() {
	const router = useRouter();
	const [clients, setClients] = useState<ClientResume[]>([]);
	const [loading, setLoading] = useState(true);
	const [busy, setBusy] = useState(false);
	const [query, setQuery] = useState('');

	async function load() {
		try {
			const res = await fetch('/api/client-resumes', { cache: 'no-store' });
			if (!res.ok) throw new Error();
			setClients(await res.json());
		} catch {
			toast.error('Failed to load client resumes');
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		void load();
	}, []);

	async function create(body: Partial<ResumeData> = {}) {
		const res = await fetch('/api/client-resumes', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body),
		});
		if (!res.ok) throw new Error();
		return (await res.json()) as ClientResume;
	}

	async function addClient() {
		setBusy(true);
		try {
			const created = await create();
			router.push(`/admin/client-resume/${created._id}`);
		} catch {
			toast.error('Failed to create client resume');
			setBusy(false);
		}
	}

	async function duplicate(id: string) {
		setBusy(true);
		try {
			const res = await fetch(`/api/client-resumes/${id}`, { cache: 'no-store' });
			if (!res.ok) throw new Error();
			const source = (await res.json()) as ResumeData;
			await create({ ...source, name: `${source.name || 'Untitled Client'} (Copy)` });
			toast.success('Client resume duplicated');
			await load();
		} catch {
			toast.error('Failed to duplicate client resume');
		} finally {
			setBusy(false);
		}
	}

	async function remove(client: ClientResume) {
		if (!confirm(`Delete the resume for ${client.name || 'this client'}?`)) return;
		const res = await fetch(`/api/client-resumes/${client._id}`, { method: 'DELETE' });
		if (!res.ok) {
			toast.error('Delete failed');
			return;
		}
		setClients((list) => list.filter((item) => item._id !== client._id));
		toast.success('Client resume deleted');
	}

	const term = query.trim().toLowerCase();
	const visible = clients.filter((client) =>
		[client.name, client.headline, client.email].some((value) => (value || '').toLowerCase().includes(term))
	);

	return (
		<div>
			<div className="mb-4 flex flex-wrap items-center justify-between gap-3">
				<div>
					<h2 className="text-xl font-semibold">Client Resumes</h2>
					<p className="text-sm text-slate-400">
						Build and download resumes for your clients with the same resume builder.
					</p>
				</div>
				<Button onClick={addClient} disabled={busy}>
					<Plus className="mr-2 h-4 w-4" />
					New Client Resume
				</Button>
			</div>

			{clients.length > 0 && (
				<div className="relative mb-4 max-w-sm">
					<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
					<Input
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Search clients"
						className="border-white/10 bg-black/30 pl-9"
					/>
				</div>
			)}

			{loading ? (
				<p className="text-slate-400">Loading client resumes...</p>
			) : visible.length === 0 ? (
				<Card className="border-white/10 bg-white/5 text-white">
					<CardContent className="py-10 text-center text-slate-400">
						{clients.length ? 'No clients match your search.' : 'No client resumes yet. Create your first one.'}
					</CardContent>
				</Card>
			) : (
				<div className="grid gap-3 md:grid-cols-2">
					{visible.map((client) => (
						<Card key={client._id} className="border-white/10 bg-white/5 text-white">
							<CardContent className="flex items-center gap-4 p-4">
								<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-300">
									<FileText className="h-5 w-5" />
								</span>
								<div className="min-w-0 flex-1">
									<Link
										href={`/admin/client-resume/${client._id}`}
										className="block truncate font-semibold hover:text-sky-300"
									>
										{client.name || 'Untitled Client'}
									</Link>
									<p className="truncate text-sm text-slate-400">{client.headline || 'No headline yet'}</p>
									<p className="mt-1 text-xs capitalize text-slate-500">
										{client.template || 'classic'}
										{client.updatedAt && ` · ${new Date(client.updatedAt).toLocaleDateString()}`}
									</p>
								</div>
								<div className="flex shrink-0 gap-1">
									<Button size="icon" variant="outline" asChild>
										<Link href={`/admin/client-resume/${client._id}`} aria-label="Edit client resume">
											<Pencil className="h-4 w-4" />
										</Link>
									</Button>
									<Button
										size="icon"
										variant="outline"
										aria-label="Duplicate client resume"
										disabled={busy}
										onClick={() => duplicate(client._id)}
									>
										<Copy className="h-4 w-4" />
									</Button>
									<Button
										size="icon"
										variant="destructive"
										aria-label="Delete client resume"
										onClick={() => remove(client)}
									>
										<Trash2 className="h-4 w-4" />
									</Button>
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			)}
		</div>
	);
}
