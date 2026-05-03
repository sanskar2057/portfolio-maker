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

export const metadata: Metadata = {
  title: {
    default: "Madhusudan Pokharel | QA/QC & Production Officer",
    template: "%s | Madhusudan Pokharel",
  },
  description:
    "Professional portfolio of Madhusudan Pokharel, a Food Technology graduate and QA/QC & Production Officer experienced in GMP, HACCP, ISO 22000, ISO/IEC 17025, audits, food safety, and production operations.",
  keywords: [
    "Madhusudan Pokharel",
    "Food Technologist",
    "QA Officer Nepal",
    "QC Officer Nepal",
    "Production Officer",
    "Food Safety",
    "HACCP",
    "GMP",
    "ISO 22000",
    "ISO/IEC 17025",
    "Food Technology Nepal",
  ],
  authors: [{ name: "Madhusudan Pokharel" }],
  creator: "Madhusudan Pokharel",
  publisher: "Madhusudan Pokharel",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Madhusudan Pokharel | QA/QC & Production Officer",
    description:
      "Food Technology professional specializing in QA, QC, GMP, HACCP, ISO systems, audits, documentation, and production operations.",
    type: "website",
    locale: "en_US",
    siteName: "Madhusudan Pokharel Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Madhusudan Pokharel | QA/QC & Production Officer",
    description:
      "Food Technology professional specializing in QA, QC, food safety, HACCP, GMP, and production operations.",
  },
  robots: {
    index: true,
    follow: true,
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