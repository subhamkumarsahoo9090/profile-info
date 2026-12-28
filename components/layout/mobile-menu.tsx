'use client';

import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

import { siteConfig } from '@/lib/site-config';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function MobileMenu({
	open,
	onOpenChange,
	pathname,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	pathname: string;
}) {
	const close = () => onOpenChange(false);

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent className="flex flex-col p-6" aria-describedby={undefined}>
				<SheetTitle className="sr-only">Menu</SheetTitle>
				<div className="flex items-center justify-between mb-8">
					<Link href="/" onClick={close} className="flex items-center space-x-2">
						<span className="font-bold text-2xl text-gradient">subham.dev</span>
					</Link>
				</div>
				<nav className="flex flex-col gap-4">
					{siteConfig.mainNav.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							onClick={close}
							className={`text-base font-medium transition-colors hover:text-primary ${pathname === item.href ? 'text-primary' : 'text-muted-foreground'
								}`}
						>
							{item.title}
						</Link>
					))}
					<Link href="/admin" prefetch={false} onClick={close} className="text-base font-medium text-primary">
						Admin
					</Link>
				</nav>
				<div className="mt-auto pt-4">
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant="outline" className="w-full justify-between">
								Social Links
								<ChevronDown className="h-4 w-4 ml-2" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end">
							<DropdownMenuItem asChild>
								<a href={siteConfig.links.github} target="_blank" rel="noreferrer">
									GitHub
								</a>
							</DropdownMenuItem>
							<DropdownMenuItem asChild>
								<a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
									LinkedIn
								</a>
							</DropdownMenuItem>
							<DropdownMenuItem asChild>
								<a href={siteConfig.links.twitter} target="_blank" rel="noreferrer">
									Twitter
								</a>
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</SheetContent>
		</Sheet>
	);
}
