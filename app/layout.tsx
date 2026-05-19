import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Weros Auto Sales LLC — Buy Here, Pay Here | Mission, TX",
  description:
    "Buy Here, Pay Here dealership in Mission, TX. No banks, no credit checks. Drive off today with quality used cars at Weros Auto Sales LLC.",
  metadataBase: new URL("https://werosauto.example.com"),
  openGraph: {
    title: "Weros Auto Sales LLC",
    description: "No banks, no credit checks. Drive off today. Mission, TX.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body className="min-h-screen flex flex-col bg-bg text-text">
        <AnnouncementBar />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
