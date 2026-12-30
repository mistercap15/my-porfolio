import type { Root } from "hast";
import Markdown from "react-markdown";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import type { BlogPost } from "../../lib/data";
import { Reader, ReaderArt } from "./Reader";
import BullFlow from "./BullFlow";
import { Cover } from "./Cover";
import "./reader.css";

function sectionLinks() {
  return (tree: Root) => {
    let n = 0;
    for (const node of tree.children) {
      if (node.type === "element" && node.tagName === "h2")
        node.properties.id = "part-" + ++n;
    }
  };
}
export default function BlogPostContent({
  post,
  next,
}: {
  post: BlogPost;
  next?: BlogPost;
}) {
  const architecture = post.slug === "bull-desk-architecture";
  return (
    <main className="articlePage" id="article-top">
      <nav className="articleNav">
        <Link href="/">
          KP<span>.</span>
        </Link>
        <Link href="/#blog">
          <ArrowLeft size={17} />
          All posts
        </Link>
      </nav>
      <article>
        <header>
          <div>
            <small>{post.tags.join("　/　")}</small>
            <h1>{post.title}</h1>
            <p>
              Khilan Patel　·　{post.date}　·　{post.readTime}
            </p>
          </div>
          <ReaderArt slug={post.slug} />
        </header>
        <Reader key={post.slug}>
          {architecture && <BullFlow />}
          <Markdown
            skipHtml
            rehypePlugins={[sectionLinks]}
            components={{
              pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
            }}
          >
            {post.content}
          </Markdown>
        </Reader>
      </article>
      {next && (
        <Link className="readerNext" href={"/blog/" + next.slug}>
          <Cover slug={next.slug} />
          <div>
            <small>Read next　/　{next.readTime}</small>
            <h2>{next.title}</h2>
          </div>
          <ArrowRight />
        </Link>
      )}
    </main>
  );
}
