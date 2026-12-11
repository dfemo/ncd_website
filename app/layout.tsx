import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";

const mona = Mona_Sans({ variable: "--font-mona", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "New Covenant District Youth", template: "%s · NCD Youth" },
  description: "One home for the youth of New Covenant District — fellowship, events, media and Youth Speaks across every branch.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mona.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
