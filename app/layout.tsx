import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import company from "@/content/company.json";
import "./globals.css";

// Headings: Archivo has a sturdy, industrial feel that suits the brand.
const headingFont = Archivo({
  variable: "--font-heading",
  subsets: ["latin"],
});

// Body text: Inter is very readable at small sizes.
const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Each page sets its own `title`; the template adds the company name after it.
  // Words come from content/company.json -> seo
  title: {
    default: company.seo.title,
    template: `%s | ${company.name}`,
  },
  description: company.seo.description,
  keywords: company.seo.keywords,
  openGraph: {
    title: company.name,
    description: company.seo.shareDescription,
    type: "website",
    locale: "en_NG",
  },
};

export const viewport: Viewport = {
  themeColor: "#021641",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${headingFont.variable} ${bodyFont.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* Lets keyboard users jump past the menu */}
        <a
          href="#main"
          className="sr-only z-100 bg-brand-red px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
