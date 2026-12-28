import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { SiteShell } from '@/components/layout/site-shell';
import { Footer } from '@/components/layout/footer';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
	title: 'subham.dev | Subham Kumar Sahoo',
	description:
		'Senior Full-Stack Developer | MERN | React Native | Next.js | TypeScript',
	icons: {
		icon: [
			{ url: '/favicon.ico', sizes: 'any' },
			{ url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
			{ url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
		],
		apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
			<head>
				<link rel="preconnect" href="https://images.pexels.com" />
			</head>
			<body className={inter.className}>
				<SiteShell footer={<Footer />}>{children}</SiteShell>
			</body>
		</html>
	);
}
