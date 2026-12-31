import { ImageResponse } from "next/og";
import { publicPosts, publicProjects } from "../../../lib/public-content";
import { siteName } from "../../../lib/seo";
export const revalidate = 300;
export const dynamic = "force-static";

async function card(segments: string[]) {
  const [section, slug] = segments;
  if (section === "home" && segments.length === 1)
    return {
      label: "PORTFOLIO",
      title: "Software engineer & trader",
      caption: "React   /   React Native   /   Market research",
      color: "#fff0cf",
    };
  if (segments.length !== 2) return;
  if (section === "work") {
    const project = (await publicProjects()).find((p) => p.name === slug);
    if (project)
      return {
        label: "SELECTED WORK",
        title: project.title,
        caption: project.tech.slice(0, 4).join("   /   "),
        color: "#d8efdf",
      };
  }
  if (section === "blog") {
    const post = (await publicPosts()).find((p) => p.slug === slug);
    if (post)
      return {
        label: "FIELD NOTES",
        title: post.title,
        caption: post.date + "   /   " + post.readTime,
        color: "#e5dfff",
      };
  }
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ segments: string[] }> },
) {
  const data = await card((await params).segments);
  if (!data) return new Response(null, { status: 404 });
  const title =
    data.title.length > 120 ? data.title.slice(0, 117) + "…" : data.title;
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: data.color,
        color: "#191815",
        padding: "56px 72px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 70,
            fontWeight: 700,
            letterSpacing: -6,
          }}
        >
          KP<span style={{ color: "#ff531b" }}>.</span>
        </div>
        <div
          style={{
            background: "#191815",
            color: "#fffaf0",
            borderRadius: 60,
            padding: "14px 28px",
            fontSize: 22,
            letterSpacing: 3,
          }}
        >
          {data.label}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: title.length > 80 ? 65 : title.length > 44 ? 78 : 104,
          fontWeight: 700,
          lineHeight: 1.04,
          letterSpacing: "-0.055em",
          maxWidth: 1040,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "2px solid #191815",
          paddingTop: 30,
          fontSize: 28,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontWeight: 700 }}>
          <div
            style={{
              background: "#ff531b",
              width: 25,
              height: 25,
              borderRadius: 25,
              marginRight: 14,
            }}
          />
          {siteName}
        </div>
        <div>{data.caption.slice(0, 50)}</div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
