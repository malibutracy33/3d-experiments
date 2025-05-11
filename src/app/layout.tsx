import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // Tailwind's base styles
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "3D Bubble Frame",
  description: "A morphing bubble frame using Three.js and Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Changed to a lighter gray, or white, for contrast with the frame */}
      <body className={`${inter.className} bg-gray-600 text-black`}>
        <nav>
          <Link
            href="/shader-experiment"
            className="text-blue-400 hover:text-blue-600 p-2"
          >
            Shader Experiment
          </Link>
          <Link
            href="/noise-experiment"
            className="text-blue-400 hover:text-blue-600 p-2"
          >
            Noise Experiment
          </Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
