import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import { catchyMager, cocoGothic, gistesy } from "./fonts";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://coconutretreatslembongan.com"),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    images: ["/images/hero-aerial.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f1ed",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${catchyMager.variable} ${cocoGothic.variable} ${gistesy.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-brown focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
