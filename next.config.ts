import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Set both values only after the new host is serving the production site.
  async redirects() {
    const previous = process.env.PREVIOUS_SITE_HOST;
    const current = process.env.SITE_URL;
    if (!previous || !current || process.env.VERCEL_ENV === "preview")
      return [];
    const destination = new URL(current);
    if (previous.toLowerCase() === destination.hostname) return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: previous.replaceAll(".", "\\.") }],
        destination: destination.origin + "/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    const paths =
      process.env.VERCEL_ENV === "preview"
        ? ["/:path*"]
        : ["/admin/:path*", "/api/:path*"];
    return paths.map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
  },
  devIndicators: false,
};

export default nextConfig;
