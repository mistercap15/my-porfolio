This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Search and deployment

The canonical host comes from `SITE_URL`, then the Vercel production alias
(`VERCEL_PROJECT_PRODUCTION_URL`). Local builds default to
`https://khilan.is-a.dev`. Vercel previews, admin and API responses send a
noindex header. Public pages refresh after five minutes on demand. Admin
writes invalidate the relevant pages, sitemap and preview images.

1. Verify DNS, HTTPS and a successful portfolio response on the new domain.
2. Set production `SITE_URL=https://khilan.is-a.dev`. To redirect an old
   domain still attached to this deployment, set `PREVIOUS_SITE_HOST` to its
   exact hostname without a scheme or path. Leave it unset if Vercel already
   manages the redirect.
3. If using HTML tag verification in Google Search Console, set
   `GOOGLE_SITE_VERIFICATION` to the content token. Redeploy after changing
   environment variables.
4. Run `SITE_URL=https://khilan.is-a.dev node scripts/check-seo.mjs https://khilan.is-a.dev`.
   Verify the property in Search Console and submit `sitemap.xml`.
   For local checks, run `node scripts/check-seo.mjs http://localhost:3000`
   against a production build.

The small Inter symbol font is a subset of the installed Fontsource file.
After upgrading Inter, refresh it with FontTools and Brotli installed:

```sh
pyftsubset node_modules/@fontsource-variable/inter/files/inter-extra-wght-normal.woff2 --unicodes=U+2190,U+2192,U+2197,U+2713 --flavor=woff2 --output-file=app/fonts/inter-symbols.woff2
```
