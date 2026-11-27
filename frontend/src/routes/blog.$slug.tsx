import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageBackdrop } from "#/components/PageBackdrop";
import type { BlogPost } from "#/lib/api";
import { fetchBlogBySlug } from "#/lib/api";
import { MarkdownText } from "./projects.$slug";

export const Route = createFileRoute("/blog/$slug")({ component: BlogDetail });
function BlogDetail() {
	const { slug } = Route.useParams();
	const [post, setPost] = useState<BlogPost | null>(null);
	const [loaded, setLoaded] = useState(false);
	useEffect(() => {
		let active = true;
		setPost(null);
		setLoaded(false);
		fetchBlogBySlug(slug).then((data) => {
			if (active) {
				setPost(data);
				setLoaded(true);
			}
		});
		return () => {
			active = false;
		};
	}, [slug]);
	const minutes = Math.max(
		1,
		Math.ceil((post?.content?.trim().split(/\s+/).length || 0) / 200),
	);
	return (
		<>
			<PageBackdrop />
			<main className="w-full max-w-7xl mx-auto relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pt-16 pb-24">
				<a
					href="/blog"
					className="text-xs uppercase tracking-widest text-[#ff4d4d]"
				>
					← All writing
				</a>
				{post ? (
					<article className="max-w-4xl">
						<p className="mt-12 text-xs uppercase tracking-widest text-[#ff4d4d]">
							{post.tags.join(" · ")} · {minutes} min read
						</p>
						<h1 className="font-serif text-5xl md:text-7xl mt-5">
							{post.title}
						</h1>
						<p className="mt-6 text-lg opacity-70 leading-relaxed">
							{post.excerpt}
						</p>
						<div className="border-t border-black/10 dark:border-white/10 mt-12 pt-8">
							<MarkdownText content={post.content || ""} />
						</div>
					</article>
				) : (
					loaded && (
						<p className="mt-12 opacity-70">
							This article is unavailable or could not be found.
						</p>
					)
				)}
			</main>
		</>
	);
}
