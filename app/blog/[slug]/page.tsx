import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { blogPosts, getBlogBySlug } from "@/data/blog";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className="bg-bone">
      {/* Header */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-12 md:py-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 eyebrow text-ink-muted hover:text-ink transition-colors mb-12"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            Back to Journal
          </Link>

          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-2">
              <p className="eyebrow text-ink-muted">{post.category}</p>
            </div>
            <div className="lg:col-span-8">
              <h1 className="font-display text-ink leading-[0.98] tracking-[-0.02em] text-[clamp(2.2rem,5.6vw,4.6rem)] mb-10">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 eyebrow text-ink-muted">
                <span>{post.date}</span>
                <span className="h-px w-6 bg-ink/30" />
                <span>{post.readTime}</span>
                <span className="h-px w-6 bg-ink/30" />
                <span>By {post.author}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article */}
      <article className="border-b border-rule">
        <div className="mx-auto max-w-[760px] px-6 md:px-10 py-20 md:py-28">
          <div
            className="prose-jewellery"
            style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "17px",
              lineHeight: 1.8,
              color: "#001227",
            }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section>
          <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-20 md:py-28">
            <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
              <div className="lg:col-span-1">
                <p className="eyebrow text-ink">— More</p>
              </div>
              <div className="lg:col-span-7">
                <h2 className="font-display text-ink leading-[1.0] tracking-[-0.02em] text-[clamp(1.8rem,3.4vw,2.6rem)]">
                  Continue reading.
                </h2>
              </div>
            </div>

            <div className="border-t border-ink/30">
              {related.map((p, i) => (
                <Link
                  key={p.id}
                  href={`/blog/${p.slug}`}
                  className="group grid grid-cols-[60px_1fr] md:grid-cols-[80px_1fr_180px] gap-6 items-baseline py-8 border-b border-rule hover:pl-2 transition-[padding] duration-500"
                >
                  <span className="eyebrow text-ink-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-[20px] md:text-[24px] text-ink leading-tight tracking-[-0.01em] group-hover:text-gold transition-colors">
                    {p.title}
                  </h3>
                  <span className="hidden md:block eyebrow text-ink-muted text-right">
                    {p.category}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
