import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import SceneWrapper from "@/app/components/SceneWrapper";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-600 text-black`}>
        {/* Fixed background canvas */}
        <SceneWrapper />

        {/* HTML overlay layer */}
        <div className="relative z-10">
          <nav className="absolute top-0 left-0 p-4">
            <Link
              href="/shader-one"
              className="text-blue-400 hover:text-blue-600 p-2"
            >
              Shader 1
            </Link>
            <Link
              href="/shader-two"
              className="text-blue-400 hover:text-blue-600 p-2"
            >
              Shader 2
            </Link>
            <Link
              href="/shader-three"
              className="text-blue-400 hover:text-blue-600 p-2"
            >
              Shader 3
            </Link>
            <Link
              href="/shader-grain"
              className="text-blue-400 hover:text-blue-600 p-2"
            >
              Shader Grain
            </Link>
            <Link
              href="/number-animation"
              className="text-blue-400 hover:text-blue-600 p-2"
            >
              NumberAnimation
            </Link>
            <Link
              href="/letter-animation"
              className="text-blue-400 hover:text-blue-600 p-2"
            >
              LetterAnimation
            </Link>
            <Link
              href="/sphere-movement"
              className="text-blue-400 hover:text-blue-600 p-2"
            >
              SphereMovement
            </Link>
            <Link
              href="/sphere-interactive"
              className="text-blue-400 hover:text-blue-600 p-2"
            >
              SphereInteractive
            </Link>
          </nav>
          {children}
        </div>
      </body>
    </html>
  );
}
