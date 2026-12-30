import "@fontsource-variable/inter";
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  metadataBase: new URL("https://khilan.dev"),
  title: {
    default: "Khilan Patel — Software Engineer",
    template: "%s | Khilan Patel",
  },
  description:
    "Khilan Patel is a software engineer in India building web and mobile apps with React, Next.js and React Native. Explore his work and engineering blog.",
  keywords: [
    "React",
    "Next.js",
    "TypeScript",
    "Vue.js",
    "React Native",
    "Software Engineer",
    "Frontend Developer",
    "Web Developer",
    "India",
  ],
  authors: [{ name: "Khilan Patel", url: "https://khilan.dev" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://khilan.dev",
    title: "Khilan Patel — Software Engineer",
    description:
      "Khilan Patel is a software engineer in India building web and mobile apps with React, Next.js and React Native. Explore his work and engineering blog.",
    siteName: "Khilan Patel",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khilan Patel — Software Engineer",
    description:
      "Software engineer based in India building React and React Native applications.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "https://khilan.dev",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Khilan Patel",
  url: "https://khilan.dev",
  jobTitle: "Software Engineer",
  description:
    "Software engineer based in India building React and React Native applications.",
  knowsAbout: ["React", "Next.js", "TypeScript", "Vue.js", "React Native"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
