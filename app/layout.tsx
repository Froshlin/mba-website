import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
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
  title: {
    default: "M.B.A. Concept Limited | Engineering, Supply & Marine Services in Lagos",
    template: "%s | M.B.A. Concept Limited",
  },
  description:
    "M.B.A. Concept Limited is a Lagos-based company providing engineering and construction, global procurement and supply, installation and maintenance, petroleum products and haulage, marine services, and HSE, branding and fashion.",
  keywords: [
    "M.B.A. Concept Limited",
    "industrial procurement Nigeria",
    "marine support Lagos",
    "oil and gas supply",
    "manpower sourcing",
    "tank cleaning",
    "corporate uniforms",
  ],
  openGraph: {
    title: "M.B.A. Concept Limited",
    description: "Integrated solutions. Practical delivery.",
    type: "website",
    locale: "en_NG",
  },
};

export const viewport: Viewport = {
  themeColor: "#021641",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /*
      suppressHydrationWarning: some browser extensions (password managers,
      translators, dev tools) add attributes to <html>/<body> before React loads,
      e.g. `location="localhost"`. Without this, React logs a hydration
      mismatch error for something our code never did.
    */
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
