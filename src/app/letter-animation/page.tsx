"use client";
import dynamic from "next/dynamic";

const LetterAnimation = dynamic(
  () => import("../components/svgAnimation/LetterAnimation"),
  {
    ssr: false,
  }
);
export default function LetterAnimationPage() {
  return (
    <main className="flex items-center justify-center h-screen w-screen">
      <LetterAnimation />
    </main>
  );
}
