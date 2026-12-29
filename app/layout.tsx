import type { Metadata } from "next";
import { Cabin, Open_Sans } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const cabin = Cabin({ variable: "--font-cabin", subsets: ["latin"] });
const openSans = Open_Sans({ variable: "--font-open-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "New Covenant District Youth", template: "%s · NCD Youth" },
  description: "One home for the youth of New Covenant District — fellowship, events, media and Youth Speaks across every branch.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cabin.variable} ${openSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#content" className="sr-only z-50 bg-white px-4 py-3 text-wine focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
