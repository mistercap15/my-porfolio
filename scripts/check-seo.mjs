// Check the HTML served to a crawler, without client-side JavaScript.
import assert from "node:assert/strict";
const base = new URL(process.argv[2] || "http://localhost:3000");
async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response;
}
const robots = await (await get("/robots.txt")).text();
const sitemap = robots.match(/^Sitemap: (.+)$/m)?.[1];
assert.ok(sitemap);
const { origin } = new URL(sitemap);
if (process.env.SITE_URL)
  assert.equal(origin, new URL(process.env.SITE_URL).origin);
const xml = await (await get("/sitemap.xml")).text();
const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
assert.equal(urls.length, new Set(urls).size);
assert(urls.includes(origin + "/"));
const images = new Set();
for (const url of urls) {
  const { pathname } = new URL(url);
  assert.equal(url, origin + pathname);
  const page = await get(pathname);
  const html = await page.text();
  assert.equal(
    new URL(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]).href,
    url,
  );
  assert.equal(
    new URL(html.match(/<meta property="og:url" content="([^"]+)"/)?.[1]).href,
    url,
  );
  assert.match(html, /<meta name="description" content="[^"]+"/);
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  const schema = JSON.parse(
    html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] ||
      "null",
  );
  const type =
    pathname === "/"
      ? "ProfilePage"
      : pathname.startsWith("/blog/")
        ? "BlogPosting"
        : "SoftwareApplication";
  assert(
    schema?.["@graph"].some(
      (item) => item["@type"] === type && item.url === url,
    ),
    url,
  );
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert(image?.startsWith(origin + "/share/") && !images.has(image), url);
  images.add(image);
  const response = await get(new URL(image).pathname);
  assert.match(response.headers.get("content-type"), /image\/png/);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.readUInt32BE(16), 1200);
  assert.equal(bytes.readUInt32BE(20), 630);
  console.log("OK", pathname);
}
assert.match(
  (await get("/admin")).headers.get("x-robots-tag") || "",
  /noindex/,
);
console.log("Verified", urls.length, "public pages and previews for", origin);
