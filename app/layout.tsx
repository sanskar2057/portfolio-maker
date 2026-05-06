import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://portfolio-maker.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Portfolio Maker | Dynamic Portfolio CMS",
    template: "%s | Portfolio Maker",
  },
  description:
    "A dynamic portfolio maker built with Next.js, Firebase, Firestore, Cloudinary, and Tailwind CSS. Create and manage portfolio content through a protected admin CMS.",
  keywords: [
    "Portfolio Maker",
    "Dynamic Portfolio",
    "Portfolio CMS",
    "Next.js Portfolio",
    "Firebase Portfolio",
    "Firestore CMS",
    "Cloudinary Upload",
    "Personal Portfolio Builder",
    "Developer Portfolio",
    "Professional Portfolio",
  ],
  authors: [{ name: "Portfolio Maker" }],
  creator: "Portfolio Maker",
  publisher: "Portfolio Maker",
  applicationName: "Portfolio Maker",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Portfolio Maker | Dynamic Portfolio CMS",
    description:
      "A reusable dynamic portfolio website with protected admin CMS, Firebase authentication, Firestore content management, Cloudinary uploads, blogs, and theme customization.",
    url: siteUrl,
    siteName: "Portfolio Maker",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio Maker | Dynamic Portfolio CMS",
    description:
      "Create and manage a dynamic portfolio using Next.js, Firebase, Firestore, Cloudinary, and Tailwind CSS.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}