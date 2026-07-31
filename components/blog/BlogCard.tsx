import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import type { BlogPost } from "@/lib/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-line transition-shadow hover:shadow-card">
      <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded bg-brand px-3 py-1 font-display text-xs font-bold uppercase tracking-wide text-white">
          {post.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-sm text-muted">
          <Calendar className="h-4 w-4" /> {post.date} · {post.readTime}
        </div>
        <Link href={`/blog/${post.slug}`}>
          <h3 className="mt-3 font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-brand">
            {post.title}
          </h3>
        </Link>
        <p className="mt-3 line-clamp-2 text-body">{post.excerpt}</p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-brand"
        >
          Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
