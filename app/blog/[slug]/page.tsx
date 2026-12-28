import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Calendar, User } from 'lucide-react';

import Image from '@/components/ui/optimized-image';
import { SectionCta } from '@/components/home/section-intro';
import { getPageItems } from '@/lib/page-data';
import { motion, fadeIn } from '@/lib/reveal';

export const revalidate = 300;

export async function generateStaticParams() {
	const posts = await getPageItems('blogs');
	return posts.filter((post) => post.slug).map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const posts = await getPageItems('blogs');
	const post = posts.find((item) => item.slug === slug);
	if (!post) notFound();
	const others = posts.filter((item) => item.slug !== slug).slice(0, 2);

	return (
		<article className="relative overflow-hidden pb-20 pt-14 md:pb-28 md:pt-20">
			<div
				aria-hidden
				className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] max-w-full -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/10 blur-3xl"
			/>
			<div className="container relative px-4">
				<motion.div variants={fadeIn('up', 0.1)} initial="hidden" animate="show" className="mx-auto max-w-3xl">
					<Link
						href="/blog"
						className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
					>
						<ArrowLeft className="h-4 w-4" />
						Back to Blog
					</Link>
					<h1 className="mt-6 text-3xl font-bold tracking-tight md:text-5xl">{post.title}</h1>
					<div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">
						{post.author && (
							<span className="flex items-center gap-1.5">
								<User className="h-4 w-4 text-primary" />
								{post.author}
							</span>
						)}
						{post.date && (
							<span className="flex items-center gap-1.5">
								<Calendar className="h-4 w-4 text-primary" />
								{post.date}
							</span>
						)}
					</div>
					{post.image && (
						<div className="mt-8 rounded-3xl bg-gradient-to-br from-primary/50 via-secondary/30 to-accent/40 p-px shadow-2xl shadow-primary/10">
							<div className="relative h-64 overflow-hidden rounded-[calc(1.5rem-1px)] bg-card sm:h-96">
								<Image
									src={post.image}
									alt={post.title}
									fill
									priority
									className="object-cover"
									sizes="(max-width: 768px) 100vw, 768px"
								/>
							</div>
						</div>
					)}
					<p className="mt-8 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
					<div className="mt-10">
						<SectionCta href="/contact">Discuss this topic</SectionCta>
					</div>

					{others.length > 0 && (
						<div className="mt-16 border-t border-white/10 pt-10">
							<h2 className="text-xl font-bold tracking-tight">More Articles</h2>
							<div className="mt-5 grid gap-4 sm:grid-cols-2">
								{others.map((item) => (
									<Link
										key={item._id || item.slug}
										href={`/blog/${item.slug}`}
										prefetch={false}
										className="group flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-card p-5 transition-colors hover:border-primary/50"
									>
										<span>
											<span className="block font-semibold">{item.title}</span>
											<span className="mt-1 block text-xs text-muted-foreground">{item.date}</span>
										</span>
										<ArrowUpRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
									</Link>
								))}
							</div>
						</div>
					)}
				</motion.div>
			</div>
		</article>
	);
}
