import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

// Metadata for Next.js
export const metadata: Metadata = {
  title: "EduBridge AI",
  description: "Your personal AI tutor",
  manifest: "/manifest.json",
};

// Separate viewport export (fixes the warning)
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900 min-h-screen flex flex-col`}>
        <Navigation />
        <main className="flex-1 max-w-md mx-auto w-full p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
