import type { Metadata } from "next";

// Use the live Vercel production alias until the custom domain is connected.
export const origin = new URL(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "https://khilan.is-a.dev"),
).origin;
export const siteName = "Khilan Patel";
export const homeTitle =
  "Khilan Patel — Software Engineer, React Native Developer & Trader";
export const homeDescription =
  "Explore Khilan Patel’s React and React Native projects, trading research, and the engineering behind Bull Desk, his NSE market research platform.";
export const person = {
  "@type": "Person",
  "@id": origin + "/#khilan",
  name: siteName,
  url: origin + "/",
  jobTitle: "Software Engineer",
  knowsAbout: [
    "React",
    "React Native",
    "Next.js",
    "TypeScript",
    "Stock market research",
  ],
  sameAs: [
    "https://github.com/mistercap15",
    "https://www.linkedin.com/in/khilan-patel-4417b196/",
    "https://x.com/kachra_seth_404",
  ],
};

export function published(date: string) {
  const value = new Date(date);
  return Number.isFinite(value.getTime())
    ? value.toISOString().slice(0, 10)
    : undefined;
}

export function socialImage(path: string) {
  return origin + "/share" + (path === "/" ? "/home" : path);
}

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  date?: string,
): Metadata {
  const url = origin + path;
  const images = [
    { url: socialImage(path), width: 1200, height: 630, alt: title },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      siteName,
      locale: "en_IN",
      url,
      title,
      description,
      images,
      ...(date
        ? {
            type: "article" as const,
            publishedTime: published(date),
            authors: [person.url],
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      creator: "@kachra_seth_404",
      title,
      description,
      images,
    },
  };
}

type Entry = {
  path: string;
  title: string;
  description: string;
  details: Record<string, unknown>;
};
export function StructuredData({ entry }: { entry?: Entry }) {
  const graph: unknown[] = [person];
  if (entry) {
    const url = origin + entry.path;
    graph.push(
      {
        ...entry.details,
        name: entry.title,
        description: entry.description,
        url,
        image: socialImage(entry.path),
        author: { "@id": person["@id"] },
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: person.url },
          { "@type": "ListItem", position: 2, name: entry.title, item: url },
        ],
      },
    );
  } else {
    graph.push(
      {
        "@type": "WebSite",
        url: person.url,
        name: siteName,
        author: { "@id": person["@id"] },
      },
      {
        "@type": "ProfilePage",
        url: person.url,
        mainEntity: { "@id": person["@id"] },
      },
    );
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
