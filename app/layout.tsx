import PortfolioMotion from "./components/PortfolioMotion";
import "@fontsource-variable/inter";
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";

import { origin, siteName, homeTitle } from "../lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: homeTitle, template: "%s | Khilan Patel" },
  authors: [{ name: siteName, url: origin }],
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <PortfolioMotion />
        </ThemeProvider>
      </body>
    </html>
  );
}
