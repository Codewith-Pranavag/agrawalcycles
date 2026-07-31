import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { BlogCard } from "@/components/blog/BlogCard";
import { BLOG_POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Cycling tips, gear guides and stories from the Agrawal Cycles team.",
};

export default function BlogPage() {
  return (
    <main>
      <PageBanner
        title="From The Gallery"
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />
      <div className="container-pw py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </main>
  );
}
