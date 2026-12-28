'use client';

import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { BackgroundMusic } from '@/components/layout/background-music';

export function SiteShell({
	children,
	footer,
}: {
	children: React.ReactNode;
	footer: React.ReactNode;
}) {
	const pathname = usePathname();
	const isAdmin = pathname?.startsWith('/admin');

	if (isAdmin) {
		return <>{children}</>;
	}

	return (
		<div className="relative min-h-screen flex flex-col">
			<Navbar />
			<main className="flex-grow pt-16 overflow-x-clip">{children}</main>
			{footer}
			<BackgroundMusic />
		</div>
	);
}
