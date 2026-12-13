import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Pratik Vats — Full-Stack Developer & CS Undergraduate",
    template: "%s | Pratik Vats",
  },
  description:
    "Full-Stack Developer building secure REST APIs and real-time systems with Java, Spring Boot, React, Node.js, PostgreSQL, and MongoDB.",
  keywords: [
    "Pratik Vats",
    "Full-Stack Developer",
    "Software Engineer",
    "Java",
    "Spring Boot",
    "React",
    "Next.js",
    "Node.js",
    "Portfolio",
  ],
  openGraph: {
    title: "Pratik Vats — Full-Stack Developer",
    description:
      "Building secure REST APIs and real-time systems with Java, Spring Boot, React, Node.js, PostgreSQL, and MongoDB.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratik Vats — Full-Stack Developer",
    description:
      "Building secure REST APIs and real-time systems with Java, Spring Boot, React, Node.js, PostgreSQL, and MongoDB.",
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
      className={`${geist.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-charcoal text-cream-muted">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[2000] focus:px-4 focus:py-2 focus:rounded-[8px] focus:bg-cream focus:text-charcoal focus:font-medium"
        >
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
