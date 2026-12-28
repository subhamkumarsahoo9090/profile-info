import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Calendar, Newspaper, PenLine, Sparkles } from 'lucide-react';

import Image from '@/components/ui/optimized-image';
import { SectionCta } from '@/components/home/section-intro';
import { getPageItems } from '@/lib/page-data';
import { motion, fadeIn, staggerContainer } from '@/lib/reveal';
import type { BlogPost } from '@/lib/constants';

export const revalidate = 300;

const tones = [
	{
		border: 'from-primary/60 via-white/10 to-primary/20',
		glow: 'bg-primary/30',
		button: 'bg-primary/20 text-primary hover:bg-primary hover:text-white',
		avatar: 'bg-primary/20 text-primary',
	},
	{
		border: 'from-secondary/60 via-white/10 to-secondary/20',
		glow: 'bg-secondary/30',
		button: 'bg-secondary/20 text-violet-300 hover:bg-secondary hover:text-white',
		avatar: 'bg-secondary/20 text-violet-300',
	},
	{
		border: 'from-accent/60 via-white/10 to-accent/20',
		glow: 'bg-accent/20',
		button: 'bg-accent/20 text-accent hover:bg-accent hover:text-accent-foreground',
		avatar: 'bg-accent/20 text-accent',
	},
];

function initials(name?: string) {
	return (name || '')
		.split(/\s+/)
		.filter(Boolean)
		.slice(0, 2)
		.map((part) => part[0].toUpperCase())
		.join('');
}

function PostImage({ post, priority, sizes }: { post: BlogPost; priority?: boolean; sizes: string }) {
	if (!post.image) {
		return (
			<div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 via-card to-secondary/20">
				<Newspaper className="h-10 w-10 text-primary" />
			</div>
		);
	}
	return (
		<Image
			src={post.image}
			alt={post.title}
			fill
			priority={priority}
			className="object-cover transition-transform duration-700 group-hover:scale-110"
			sizes={sizes}
		/>
	);
}

function Meta({ post, avatar }: { post: BlogPost; avatar: string }) {
	return (
		<div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
			{post.author && (
				<span className="flex items-center gap-2">
					<span
						aria-hidden
						className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold ${avatar}`}
					>
						{initials(post.author)}
					</span>
					<span className="font-medium text-foreground/80">{post.author}</span>
				</span>
			)}
			{post.date && (
				<span className="flex items-center gap-1.5">
					<Calendar className="h-3.5 w-3.5" />
					{post.date}
				</span>
			)}
		</div>
	);
}

export default async function BlogPage() {
	const blogPosts = await getPageItems('blogs');
	const [featured, ...rest] = blogPosts;

	return (
		<div className="relative overflow-hidden pb-20 pt-14 md:pb-28 md:pt-20">
			<div
				aria-hidden
				className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] max-w-full -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/10 blur-3xl"
			/>
			<div
				aria-hidden
				className="pointer-events-none absolute -right-40 top-1/2 h-[380px] w-[380px] rounded-full bg-secondary/10 blur-3xl"
			/>
			<div
				aria-hidden
				className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-[0.06] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
			/>

			<div className="container relative px-4">
				<div className="mx-auto max-w-6xl">
					<motion.div
						variants={fadeIn('down', 0.1)}
						initial="hidden"
						animate="show"
						className="mx-auto max-w-2xl text-center"
					>
						<span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
							<PenLine className="h-3.5 w-3.5" />
							{blogPosts.length} {blogPosts.length === 1 ? 'article' : 'articles'}
						</span>
						<h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
							From the <span className="text-gradient">Blog</span>
						</h1>
						<p className="mt-4 text-base text-muted-foreground md:text-lg">
							Notes on fintech onboarding, geospatial systems and shipping enterprise PWAs.
						</p>
					</motion.div>

					{featured ? (
						<motion.div variants={fadeIn('up', 0.2)} initial="hidden" animate="show" className="mt-12">
							<article className="group rounded-3xl bg-gradient-to-br from-primary/50 via-secondary/30 to-accent/40 p-px shadow-2xl shadow-primary/10">
								<div className="grid overflow-hidden rounded-[calc(1.5rem-1px)] bg-card lg:grid-cols-2">
									<div className="relative h-64 overflow-hidden sm:h-80 lg:h-auto lg:min-h-[380px]">
										<PostImage post={featured} priority sizes="(max-width: 1024px) 100vw, 576px" />
										<div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent lg:bg-gradient-to-l lg:from-card/60" />
										<span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-background/80 px-3 py-1 text-xs font-semibold backdrop-blur-md">
											<Sparkles className="h-3.5 w-3.5 text-accent" />
											Featured
										</span>
									</div>
									<div className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-card to-secondary/10 p-6 sm:p-8 md:p-10">
										<div
											aria-hidden
											className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary/30 blur-3xl"
										/>
										<div className="relative">
											<Meta post={featured} avatar={tones[0].avatar} />
											<h2 className="mt-5 text-2xl font-bold tracking-tight md:text-3xl">
												<Link
													href={`/blog/${featured.slug}`}
													prefetch={false}
													className="transition-colors hover:text-primary"
												>
													{featured.title}
												</Link>
											</h2>
											<p className="mt-4 leading-relaxed text-muted-foreground">{featured.excerpt}</p>
											<Link
												href={`/blog/${featured.slug}`}
												prefetch={false}
												className="group/btn mt-8 inline-flex h-12 items-center rounded-xl bg-gradient-to-r from-primary to-secondary px-7 font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 hover:brightness-110"
											>
												Read More
												<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
											</Link>
										</div>
									</div>
								</div>
							</article>
						</motion.div>
					) : (
						<div className="mx-auto mt-12 max-w-md rounded-3xl border border-white/10 bg-card p-10 text-center">
							<Newspaper className="mx-auto h-10 w-10 text-primary" />
							<p className="mt-4 font-semibold">No articles yet</p>
							<p className="mt-1 text-sm text-muted-foreground">New posts will appear here soon.</p>
						</div>
					)}

					{rest.length > 0 && (
						<>
							<div className="mb-6 mt-14 flex items-center gap-4">
								<h2 className="shrink-0 text-xl font-bold tracking-tight">More Articles</h2>
								<span aria-hidden className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
							</div>
							<motion.div
								variants={staggerContainer()}
								initial="hidden"
								animate="show"
								className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${rest.length > 2 ? 'lg:grid-cols-3' : ''}`}
							>
								{rest.map((post, index) => {
									const tone = tones[(index + 1) % tones.length];
									return (
										<motion.div
											key={post._id || post.slug || index}
											variants={fadeIn('up', 0.1 * (index + 1))}
											className="flex"
										>
											<article
												className={`group w-full rounded-3xl bg-gradient-to-br p-px shadow-xl shadow-black/20 transition-transform duration-300 hover:-translate-y-1.5 ${tone.border}`}
											>
												<div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-card">
													<div className="relative h-56 overflow-hidden">
														<PostImage
															post={post}
															priority={index < 2}
															sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 576px"
														/>
														<div className="absolute inset-x-0 -bottom-px top-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
														<span className="absolute left-4 top-4 rounded-full border border-white/10 bg-background/70 px-2.5 py-1 text-xs font-semibold backdrop-blur-md">
															{String(index + 2).padStart(2, '0')}
														</span>
													</div>
													<div
														aria-hidden
														className={`pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full opacity-50 blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${tone.glow}`}
													/>
													<div className="relative flex flex-grow flex-col p-6 pt-4">
														<Meta post={post} avatar={tone.avatar} />
														<h3 className="mt-4 text-xl font-bold tracking-tight">
															<Link
																href={`/blog/${post.slug}`}
																prefetch={false}
																className="transition-colors hover:text-primary"
															>
																{post.title}
															</Link>
														</h3>
														<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
															{post.excerpt}
														</p>
														<div className="mt-auto pt-6">
															<Link
																href={`/blog/${post.slug}`}
																prefetch={false}
																className={`flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${tone.button}`}
															>
																Read More
																<ArrowUpRight className="h-4 w-4" />
															</Link>
														</div>
													</div>
												</div>
											</article>
										</motion.div>
									);
								})}
							</motion.div>
						</>
					)}

					<div className="mt-16 rounded-3xl bg-gradient-to-r from-primary/40 via-white/10 to-secondary/40 p-px">
						<div className="flex flex-col items-center justify-between gap-6 rounded-[calc(1.5rem-1px)] bg-card p-8 text-center md:flex-row md:text-left">
							<div>
								<h2 className="text-2xl font-bold tracking-tight">
									Want to talk about a <span className="text-gradient">project?</span>
								</h2>
								<p className="mt-2 text-muted-foreground">
									I&apos;m always happy to discuss ideas, engineering and new opportunities.
								</p>
							</div>
							<SectionCta href="/contact">Get in Touch</SectionCta>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
