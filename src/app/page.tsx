import BubbleFrameScene from "./components/BubbleFrameScene";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="relative w-full max-w-3xl aspect-[4/3] md:aspect-[16/9]">
        {/* 
          Framer Motion can be used here for entry animations if desired, 
          but the BubbleFrameScene itself needs to be a client component.
          Let's make the BubbleFrameScene a client component and wrap it
          with motion.div inside it if needed, or simply let it handle its own canvas.
          For simplicity, we'll just render it directly.
        */}
        <BubbleFrameScene />
      </div>
      <div className="absolute top-5 left-5 text-xs text-gray-600">
        <p>Bubble Frame Demo</p>
        <p>Three.js + Next.js + Tailwind</p>
      </div>
    </main>
  );
}
