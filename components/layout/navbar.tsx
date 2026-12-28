'use client';

import { useState, useEffect, lazy, Suspense } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';

import { siteConfig } from '@/lib/site-config';
import { Button } from '@/components/ui/button';

const loadMobileMenu = () => import('@/components/layout/mobile-menu');
const MobileMenu = lazy(loadMobileMenu);

export function Navbar() {
	const [isScrolled, setIsScrolled] = useState(false);
	const [menuMounted, setMenuMounted] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const pathname = usePathname();

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 50);
		};

		handleScroll();
		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	useEffect(() => {
		setMenuOpen(false);
	}, [pathname]);

	return (
		<header
			className={`nav-enter fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
				}`}
		>
			<div className="container flex h-16 items-center justify-between py-4">
				<div className="flex items-center gap-6 md:gap-10">
					<Link href="/" className="flex items-center space-x-2">
						<div className="font-bold text-2xl text-gradient transition-transform hover:scale-105">
							subham.dev
						</div>
					</Link>
					<nav className="hidden md:flex gap-6">
						{siteConfig.mainNav.map((item) => (
							<Link
								key={item.href}
								href={item.href}
								className={`nav-link text-sm font-medium transition-colors hover:text-primary ${pathname === item.href ? 'text-primary active' : 'text-muted-foreground'
									}`}
							>
								{item.title}
							</Link>
						))}
					</nav>
				</div>

				{/* Mobile menu */}
				<div className="md:hidden">
					<Button
						variant="ghost"
						size="icon"
						aria-haspopup="dialog"
						aria-expanded={menuOpen}
						onPointerEnter={() => void loadMobileMenu()}
						onFocus={() => void loadMobileMenu()}
						onClick={() => {
							setMenuMounted(true);
							setMenuOpen(true);
						}}
					>
						<Menu className="h-5 w-5" />
						<span className="sr-only">Toggle menu</span>
					</Button>
					{menuMounted && (
						<Suspense fallback={null}>
							<MobileMenu open={menuOpen} onOpenChange={setMenuOpen} pathname={pathname} />
						</Suspense>
					)}
				</div>

				{/* Desktop actions */}
				<div className="hidden md:flex items-center gap-4">
					<Link href="/admin" prefetch={false}>
						<Button variant="outline">Admin</Button>
					</Link>
					<Link href="/contact">
						<Button>Contact Me</Button>
					</Link>
				</div>
			</div>
		</header>
	);
}
