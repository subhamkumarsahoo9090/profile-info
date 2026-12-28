'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { PublicUser } from '@/lib/users';

const emptyForm = { name: '', email: '', password: '' };

export function UsersTable() {
	const [users, setUsers] = useState<PublicUser[]>([]);
	const [loading, setLoading] = useState(true);
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<PublicUser | null>(null);
	const [form, setForm] = useState(emptyForm);
	const [saving, setSaving] = useState(false);

	async function load() {
		try {
			const res = await fetch('/api/users', { cache: 'no-store' });
			if (!res.ok) throw new Error();
			setUsers(await res.json());
		} catch {
			toast.error('Failed to load users');
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		void load();
	}, []);

	function openForm(user: PublicUser | null) {
		setEditing(user);
		setForm(user ? { name: user.name, email: user.email, password: '' } : emptyForm);
		setOpen(true);
	}

	async function save(event: FormEvent) {
		event.preventDefault();
		setSaving(true);
		try {
			const res = await fetch(editing ? `/api/users/${editing.id}` : '/api/users', {
				method: editing ? 'PUT' : 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(form),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || 'Save failed');
			toast.success(editing ? 'User updated' : 'User created');
			setOpen(false);
			await load();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : 'Save failed');
		} finally {
			setSaving(false);
		}
	}

	async function remove(user: PublicUser) {
		if (!confirm(`Delete user ${user.email}?`)) return;
		const res = await fetch(`/api/users/${user.id}`, { method: 'DELETE' });
		if (!res.ok) {
			toast.error('Delete failed');
			return;
		}
		setUsers((list) => list.filter((item) => item.id !== user.id));
		toast.success('User deleted');
	}

	return (
		<div>
			<div className="mb-4 flex flex-wrap items-center justify-between gap-3">
				<div>
					<h2 className="text-xl font-semibold">Users</h2>
					<p className="text-sm text-slate-400">
						Users you create can sign in and only access the Client Resumes tab.
					</p>
				</div>
				<Button onClick={() => openForm(null)}>
					<Plus className="mr-2 h-4 w-4" />
					Add User
				</Button>
			</div>

			<Card className="border-white/10 bg-white/5 text-white">
				<CardContent className="p-0">
					{loading ? (
						<p className="p-6 text-slate-400">Loading users...</p>
					) : (
						<Table>
							<TableHeader>
								<TableRow className="border-white/10 hover:bg-transparent">
									<TableHead>Name</TableHead>
									<TableHead>Email</TableHead>
									<TableHead>Role</TableHead>
									<TableHead>Created</TableHead>
									<TableHead className="text-right">Actions</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{users.map((user) => (
									<TableRow key={user.id} className="border-white/10 hover:bg-white/5">
										<TableCell className="font-medium">{user.name}</TableCell>
										<TableCell className="text-slate-300">{user.email}</TableCell>
										<TableCell>
											<span
												className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${
													user.role === 'admin' ? 'bg-sky-500/20 text-sky-300' : 'bg-white/10 text-slate-300'
												}`}
											>
												{user.role}
											</span>
										</TableCell>
										<TableCell className="text-slate-400">
											{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}
										</TableCell>
										<TableCell>
											<div className="flex justify-end gap-1">
												<Button
													size="icon"
													variant="outline"
													aria-label={`Edit ${user.email}`}
													onClick={() => openForm(user)}
												>
													<Pencil className="h-4 w-4" />
												</Button>
												{user.role !== 'admin' && (
													<Button
														size="icon"
														variant="destructive"
														aria-label={`Delete ${user.email}`}
														onClick={() => remove(user)}
													>
														<Trash2 className="h-4 w-4" />
													</Button>
												)}
											</div>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					)}
				</CardContent>
			</Card>

			<Dialog open={open} onOpenChange={setOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>{editing ? 'Edit User' : 'Add User'}</DialogTitle>
					</DialogHeader>
					<form onSubmit={save} className="space-y-4">
						<div className="space-y-2">
							<Label htmlFor="user-name">Name</Label>
							<Input
								id="user-name"
								required
								value={form.name}
								onChange={(e) => setForm({ ...form, name: e.target.value })}
							/>
						</div>
						<div className="space-y-2">
							<Label htmlFor="user-email">Email</Label>
							<Input
								id="user-email"
								type="email"
								required
								autoComplete="off"
								value={form.email}
								onChange={(e) => setForm({ ...form, email: e.target.value })}
							/>
						</div>
						<div className="space-y-2">
							<Label htmlFor="user-password">{editing ? 'New Password (optional)' : 'Password'}</Label>
							<Input
								id="user-password"
								type="password"
								required={!editing}
								minLength={6}
								autoComplete="new-password"
								value={form.password}
								onChange={(e) => setForm({ ...form, password: e.target.value })}
							/>
						</div>
						<DialogFooter>
							<Button type="submit" disabled={saving}>
								{saving ? 'Saving...' : editing ? 'Save Changes' : 'Create User'}
							</Button>
						</DialogFooter>
					</form>
				</DialogContent>
			</Dialog>
		</div>
	);
}
