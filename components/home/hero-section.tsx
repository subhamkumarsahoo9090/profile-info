import Link from 'next/link';
import { ArrowRight, FileDown } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { HeroBackground } from '@/components/home/hero-background';
import { SectionBackdrop } from '@/components/home/section-backdrop';
import { motion, fadeIn, staggerContainer } from '@/lib/reveal';
import type { Profile } from '@/lib/constants';

export function HeroSection({ profile }: { profile: Profile }) {
	return (
		<section className="relative -mt-16 overflow-hidden pt-16">
			<SectionBackdrop hero />
			<HeroBackground />

			<div className="container relative z-10 px-4 py-20 md:py-32 flex flex-col items-center justify-center min-h-[90vh]">
				<motion.div
					variants={staggerContainer()}
					initial="hidden"
					animate="show"
					className="max-w-3xl mx-auto text-center"
				>
					<motion.h2
						variants={fadeIn('up', 0)}
						className="text-3xl md:text-4xl font-bold mb-4 text-primary"
					>
						{profile.headline}
					</motion.h2>

					<motion.h1
						variants={fadeIn('up', 0.1)}
						className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
					>
						<span className="text-gradient">{profile.name}</span>
					</motion.h1>

					<motion.p
						variants={fadeIn('up', 0.2)}
						className="mt-6 text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto"
					>
						{profile.tagline}
					</motion.p>

					<motion.div
						variants={fadeIn('up', 0.3)}
						className="mt-10 flex flex-wrap gap-4 justify-center"
					>
						<Button size="lg" asChild>
							<Link href="/projects">
								View Projects <ArrowRight className="ml-2 h-4 w-4" />
							</Link>
						</Button>
						<Button size="lg" variant="outline" asChild>
							<Link href="/contact">
								Contact Me <FileDown className="ml-2 h-4 w-4" />
							</Link>
						</Button>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
