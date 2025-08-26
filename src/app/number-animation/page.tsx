"use client";
import dynamic from "next/dynamic";

const NumberAnimation = dynamic(
  () => import("../components/svgAnimation/NumberAnimation"),
  {
    ssr: false,
  }
);

export default function LetterAnimationPage() {
  return (
    <main className="flex items-center justify-center h-screen w-screen">
      <NumberAnimation />
    </main>
  );
}
