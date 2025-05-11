// src/app/shader-experiment/page.tsx
import NoiseCanvas from "../components/NoiseCanvas";

export default function NoiseExperimentPage() {
  return (
    <main className="w-screen h-screen overflow-hidden">
      {" "}
      {/* Ensure it takes full screen */}
      <NoiseCanvas imageUrl="/andrew.webp" /> {/* Pass image URL as a prop */}
    </main>
  );
}
