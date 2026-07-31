import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, Tag } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { BlogCard } from "@/components/blog/BlogCard";
import { BLOG_POSTS, getPostBySlug, getRelatedPosts } from "@/lib/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.image] },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const related = getRelatedPosts(slug);

  return (
    <main>
      <PageBanner
        title={post.title}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.category },
        ]}
        image={post.image}
      />

      <article className="container-pw py-14 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4" /> {post.date}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" /> {post.readTime}
            </span>
            <span className="rounded bg-brand/10 px-3 py-1 font-medium text-brand">
              {post.category}
            </span>
          </div>

          <div className="relative my-8 aspect-[16/9] overflow-hidden rounded-lg">
            <Image src={post.image} alt={post.title} fill sizes="(max-width:768px) 100vw, 768px" className="object-cover" priority />
          </div>

          <div className="space-y-5 text-lg leading-relaxed text-body">
            {post.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-line pt-6">
            <Tag className="h-4 w-4 text-brand" />
            {post.tags.map((t) => (
              <span key={t} className="rounded-full bg-surface px-3 py-1 text-sm text-body">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4 rounded-lg bg-surface p-6">
            <div className="relative h-16 w-16 overflow-hidden rounded-full">
              <Image src={post.authorAvatar} alt={post.author} fill sizes="64px" className="object-cover" />
            </div>
            <div>
              <p className="text-sm text-muted">Written by</p>
              <p className="font-display text-lg font-bold text-ink">{post.author}</p>
            </div>
          </div>
        </div>
      </article>

      <section className="section bg-surface">
        <div className="container-pw">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="font-display text-3xl font-extrabold text-ink">
              Related Articles
            </h2>
            <Link href="/blog" className="font-display text-sm font-semibold uppercase text-brand">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
