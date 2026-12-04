import type { Metadata } from "next";
import { Geist, Geist_Mono, Cookie } from "next/font/google";
import { siteUrl } from "./lib/site";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cookie = Cookie({
  variable: "--font-cookie",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    google: "wnPV75cXWYpLy5OR1f0susZcWO8rtSq5L0AL8DqkbGI",
  },
  title: "Codecutter",
  description:
    "Trim your React and Tailwind components before pasting them into Claude, ChatGpt, Gemini or any AI assistant, and save tokens. Runs entirely in your browser — nothing is uploaded.",
  appleWebApp: {
    title: "Codecutter",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cookie.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
