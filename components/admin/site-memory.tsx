'use client';

import { useEffect, useMemo, useState } from 'react';
import {
	Copy,
	ExternalLink,
	Eye,
	EyeOff,
	Globe,
	Pencil,
	Plus,
	Search,
	Trash2,
} from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type SiteMemoryItem = {
	_id: string;
	name: string;
	url: string;
	adminId: string;
	password: string;
	notes: string;
};

const emptyForm = {
	name: '',
	url: '',
	adminId: '',
	password: '',
	notes: '',
};

export function SiteMemory() {
	const [items, setItems] = useState<SiteMemoryItem[]>([]);
	const [loading, setLoading] = useState(true);
	const [query, setQuery] = useState('');
	const [open, setOpen] = useState(false);
	const [saving, setSaving] = useState(false);
	const [editing, setEditing] = useState<SiteMemoryItem | null>(null);
	const [form, setForm] = useState(emptyForm);
	const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});

	async function load() {
		try {
			const res = await fetch('/api/site-memory', { cache: 'no-store' });
			if (!res.ok) throw new Error();
			setItems(await res.json());
		} catch {
			toast.error('Failed to load saved websites');
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		void load();
	}, []);

	const visible = useMemo(() => {
		const term = query.trim().toLowerCase();
		if (!term) return items;
		return items.filter((item) =>
			[item.name, item.url, item.adminId, item.notes].some((value) =>
				value.toLowerCase().includes(term)
			)
		);
	}, [items, query]);

	function openCreate() {
		setEditing(null);
		setForm(emptyForm);
		setOpen(true);
	}

	function openEdit(item: SiteMemoryItem) {
		setEditing(item);
		setForm({
			name: item.name,
			url: item.url,
			adminId: item.adminId,
			password: item.password,
			notes: item.notes,
		});
		setOpen(true);
	}

	async function save() {
		setSaving(true);
		try {
			const res = await fetch(editing ? `/api/site-memory/${editing._id}` : '/api/site-memory', {
				method: editing ? 'PUT' : 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(form),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || 'Save failed');
			toast.success(editing ? 'Website updated' : 'Website saved');
			setOpen(false);
			await load();
		} catch (error) {
			toast.error(error instanceof Error ? error.message : 'Save failed');
		} finally {
			setSaving(false);
		}
	}

	async function remove(item: SiteMemoryItem) {
		if (!confirm(`Delete ${item.name}?`)) return;
		const res = await fetch(`/api/site-memory/${item._id}`, { method: 'DELETE' });
		if (!res.ok) {
			toast.error('Delete failed');
			return;
		}
		toast.success('Website removed');
		setItems((list) => list.filter((row) => row._id !== item._id));
	}

	async function copy(label: string, value: string) {
		if (!value) {
			toast.error(`No ${label} saved yet`);
			return;
		}
		try {
			await navigator.clipboard.writeText(value);
			toast.success(`${label} copied`);
		} catch {
			toast.error('Could not copy');
		}
	}

	return (
		<div>
			<div className="mb-4 flex flex-wrap items-center justify-between gap-3">
				<div>
					<h2 className="text-xl font-semibold">Memory Links</h2>
					<p className="text-sm text-slate-400">
						Private list of websites, admin IDs, and passwords. This stays on your admin dashboard only.
					</p>
				</div>
				<Button onClick={openCreate}>
					<Plus className="mr-2 h-4 w-4" />
					Add Website
				</Button>
			</div>

			{items.length > 0 && (
				<div className="relative mb-4 max-w-sm">
					<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
					<Input
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Search websites"
						className="border-white/10 bg-black/30 pl-9"
					/>
				</div>
			)}

			{loading ? (
				<p className="text-slate-400">Loading saved websites...</p>
			) : visible.length === 0 ? (
				<Card className="border-white/10 bg-white/5 text-white">
					<CardContent className="py-10 text-center text-slate-400">
						{items.length ? 'No websites match your search.' : 'No websites saved yet.'}
					</CardContent>
				</Card>
			) : (
				<div className="grid gap-3">
					{visible.map((item) => {
						const showPassword = Boolean(visiblePasswords[item._id]);
						return (
							<Card key={item._id} className="border-white/10 bg-white/5 text-white">
								<CardContent className="grid gap-4 p-4 lg:grid-cols-[1.2fr_1fr_auto] lg:items-center">
									<div className="min-w-0">
										<div className="flex items-center gap-2">
											<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-300">
												<Globe className="h-4 w-4" />
											</span>
											<div className="min-w-0">
												<p className="truncate font-semibold">{item.name}</p>
												<a
													href={item.url}
													target="_blank"
													rel="noreferrer"
													className="block truncate text-sm text-sky-300 hover:underline"
												>
													{item.url}
												</a>
											</div>
										</div>
										{item.notes && (
											<p className="mt-2 text-sm text-slate-400">{item.notes}</p>
										)}
									</div>

									<div className="grid gap-2 text-sm">
										<div className="flex items-center justify-between gap-2 rounded-md border border-white/10 bg-black/20 px-3 py-2">
											<div className="min-w-0">
												<p className="text-xs text-slate-500">Admin ID</p>
												<p className="truncate">{item.adminId || 'Not saved'}</p>
											</div>
											<Button
												size="icon"
												variant="ghost"
												aria-label="Copy admin ID"
												onClick={() => copy('Admin ID', item.adminId)}
											>
												<Copy className="h-4 w-4" />
											</Button>
										</div>
										<div className="flex items-center justify-between gap-2 rounded-md border border-white/10 bg-black/20 px-3 py-2">
											<div className="min-w-0">
												<p className="text-xs text-slate-500">Password</p>
												<p className="truncate">
													{item.password
														? showPassword
															? item.password
															: '••••••••'
														: 'Not saved'}
												</p>
											</div>
											<div className="flex">
												<Button
													size="icon"
													variant="ghost"
													aria-label={showPassword ? 'Hide password' : 'Show password'}
													onClick={() =>
														setVisiblePasswords((current) => ({
															...current,
															[item._id]: !current[item._id],
														}))
													}
												>
													{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
												</Button>
												<Button
													size="icon"
													variant="ghost"
													aria-label="Copy password"
													onClick={() => copy('Password', item.password)}
												>
													<Copy className="h-4 w-4" />
												</Button>
											</div>
										</div>
									</div>

									<div className="flex flex-wrap gap-2 lg:justify-end">
										<Button size="sm" variant="outline" asChild>
											<a href={item.url} target="_blank" rel="noreferrer">
												<ExternalLink className="mr-1 h-4 w-4" />
												Open
											</a>
										</Button>
										<Button size="sm" variant="outline" onClick={() => openEdit(item)}>
											<Pencil className="mr-1 h-4 w-4" />
											Edit
										</Button>
										<Button size="sm" variant="destructive" onClick={() => remove(item)}>
											<Trash2 className="mr-1 h-4 w-4" />
											Delete
										</Button>
									</div>
								</CardContent>
							</Card>
						);
					})}
				</div>
			)}

			<Dialog open={open} onOpenChange={setOpen}>
				<DialogContent className="border-white/10 bg-[#111827] text-white">
					<DialogHeader>
						<DialogTitle>{editing ? 'Edit Website' : 'Add Website'}</DialogTitle>
					</DialogHeader>
					<div className="grid gap-3 py-2">
						<div className="space-y-2">
							<Label>Name</Label>
							<Input
								value={form.name}
								onChange={(e) => setForm({ ...form, name: e.target.value })}
								className="border-white/10 bg-black/30"
								placeholder="Node Concept"
							/>
						</div>
						<div className="space-y-2">
							<Label>Website URL</Label>
							<Input
								value={form.url}
								onChange={(e) => setForm({ ...form, url: e.target.value })}
								className="border-white/10 bg-black/30"
								placeholder="https://example.com"
							/>
						</div>
						<div className="space-y-2">
							<Label>Admin ID</Label>
							<Input
								value={form.adminId}
								onChange={(e) => setForm({ ...form, adminId: e.target.value })}
								className="border-white/10 bg-black/30"
								placeholder="admin email or username"
							/>
						</div>
						<div className="space-y-2">
							<Label>Admin Password</Label>
							<Input
								type="password"
								value={form.password}
								onChange={(e) => setForm({ ...form, password: e.target.value })}
								className="border-white/10 bg-black/30"
								placeholder="Save the admin password"
							/>
						</div>
						<div className="space-y-2">
							<Label>Notes</Label>
							<Textarea
								value={form.notes}
								onChange={(e) => setForm({ ...form, notes: e.target.value })}
								className="min-h-[80px] border-white/10 bg-black/30"
								placeholder="Optional reminder"
							/>
						</div>
					</div>
					<DialogFooter>
						<Button variant="outline" onClick={() => setOpen(false)}>
							Cancel
						</Button>
						<Button onClick={save} disabled={saving}>
							{saving ? 'Saving...' : 'Save'}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
