import Markdown from "react-markdown";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "../../lib/data";

export default function BlogPostContent({
  post,
  next,
}: {
  post: BlogPost;
  next?: BlogPost;
}) {
  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#171715]">
      <nav className="max-w-4xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="text-3xl font-black tracking-tighter">
          KP<span className="text-[#ff4c19]">.</span>
        </Link>
        <Link href="/#blog">← Back to blog</Link>
      </nav>
      <article className="max-w-4xl mx-auto px-6 lg:px-8 py-16">
        <header className="pb-10 mb-10 border-b border-black/20">
          <p className="font-mono text-sm uppercase tracking-wide">
            {post.date} · {post.readTime}
          </p>
          <h1 className="my-7 text-4xl sm:text-6xl font-semibold tracking-[-.06em]">
            {post.title}
          </h1>
          <div className="flex gap-2 flex-wrap">
            {post.tags.map((tag) => (
              <span
                className="text-sm border border-black/20 px-3 py-1 rounded-full"
                key={tag}
              >
                {tag}
              </span>
            ))}
          </div>
        </header>
        <div className="text-lg text-[#464641] leading-relaxed [overflow-wrap:anywhere]">
          <Markdown
            skipHtml
            components={{
              h2: ({ children }) => (
                <h2 className="text-3xl font-semibold tracking-tight mt-12 mb-5 text-[#171715]">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-xl font-semibold mt-8 mb-3">{children}</h3>
              ),
              p: ({ children }) => <p className="my-5">{children}</p>,
              ul: ({ children }) => (
                <ul className="list-disc pl-6 space-y-2 marker:text-[#c33c0c]">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal pl-6 space-y-2 marker:text-[#c33c0c]">
                  {children}
                </ol>
              ),
              a: ({ children, href }) => (
                <a
                  className="text-[#ab360d] underline underline-offset-4"
                  href={href}
                >
                  {children}
                </a>
              ),
              code: ({ children }) => (
                <code className="text-[.88em] rounded-md bg-black/5 px-1.5 py-0.5">
                  {children}
                </code>
              ),
              pre: ({ children }) => (
                <pre
                  tabIndex={0}
                  className="bg-[#1c1c1a] text-[#f7f6f2] my-7 p-5 sm:p-7 rounded-2xl overflow-x-auto text-base [&_code]:bg-transparent [&_code]:p-0"
                >
                  {children}
                </pre>
              ),
            }}
          >
            {post.content}
          </Markdown>
        </div>
        {next && (
          <Link
            className="block rounded-3xl bg-[#ffdfbc] p-7 mt-16 transition-colors hover:bg-[#ffcd98]"
            href={"/blog/" + next.slug}
          >
            <span className="font-mono text-xs uppercase tracking-widest">
              Read next · {next.readTime}
            </span>
            <span className="flex justify-between items-center gap-6 font-semibold text-2xl tracking-tight mt-4">
              {next.title}
              <ArrowRight className="shrink-0" />
            </span>
          </Link>
        )}
        {/* Bottom nav */}
        <div className="h-px bg-border my-10" />
        <div className="flex items-center justify-between">
          <Link
            href="/#blog"
            className="text-sm text-muted hover:text-[#b73910] transition-colors"
          >
            ← All posts
          </Link>
          <a
            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent("https://khilan.dev/blog/" + post.slug)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted hover:text-[#b73910] transition-colors"
          >
            Share on X ↗
          </a>
        </div>
      </article>
    </div>
  );
}
