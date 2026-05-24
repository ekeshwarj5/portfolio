import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ekeshwar Jhode — Engineer",
  description:
    "Full-stack engineer building distributed systems, LLM platforms, and high-performance backends. Knight on LeetCode.",
  openGraph: {
    title: "Ekeshwar Jhode — Engineer",
    description:
      "Full-stack engineer building distributed systems, LLM platforms, and high-performance backends.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} ${space.variable}`}
    >
      <body className="font-sans bg-bg text-zinc-200 antialiased">
        {children}
      </body>
    </html>
  );
}
