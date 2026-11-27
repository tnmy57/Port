import {
	createFileRoute,
	Outlet,
	useRouterState,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageBackdrop } from "#/components/PageBackdrop";
import type { BlogPost } from "#/lib/api";
import { fetchBlogs } from "#/lib/api";

export const Route = createFileRoute("/blog")({ component: BlogIndex });
function BlogIndex() {
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	const [posts, setPosts] = useState<BlogPost[] | null>(null);
	const [loaded, setLoaded] = useState(false);
	useEffect(() => {
		let active = true;
		fetchBlogs().then((data) => {
			if (active) {
				setPosts(data);
				setLoaded(true);
			}
		});
		return () => {
			active = false;
		};
	}, []);
	if (pathname.replace(/\/$/, "") !== "/blog") return <Outlet />;
	return (
		<>
			<PageBackdrop />
			<main className="w-full max-w-7xl mx-auto relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pt-16 pb-24">
				<p className="text-xs text-[#ff4d4d] uppercase tracking-[0.3em] font-bold">
					Writing
				</p>
				<h1 className="font-serif text-5xl md:text-7xl mt-5">
					Engineering <em className="font-normal">notes.</em>
				</h1>
				<p className="mt-5 opacity-70 leading-relaxed">
					Thoughts on building, shipping and running software.
				</p>
				<div className="mt-12 max-w-4xl">
					{posts?.map((post) => (
						<article
							key={post.slug}
							className="border-t border-black/10 dark:border-white/10 py-8"
						>
							<p className="text-xs uppercase tracking-widest text-[#ff4d4d]">
								{post.tags.join(" · ")}
							</p>
							<h2 className="font-serif text-3xl mt-3">
								<a href={`/blog/${encodeURIComponent(post.slug)}`}>
									{post.title} ↗
								</a>
							</h2>
							<p className="mt-3 opacity-70 leading-relaxed">{post.excerpt}</p>
							<p className="mt-4 text-xs opacity-60">
								{post.publishedAt
									? new Date(post.publishedAt).toLocaleDateString("en-IN", {
											timeZone: "UTC",
											year: "numeric",
											month: "short",
											day: "numeric",
										})
									: "Engineering notes"}
							</p>
						</article>
					))}
					{loaded && (!posts || posts.length === 0) && (
						<p className="border-t border-black/10 dark:border-white/10 pt-8 opacity-70">
							{posts
								? "No articles published yet."
								: "Writing is temporarily unavailable. Please check back soon."}
						</p>
					)}
				</div>
			</main>
		</>
	);
}
