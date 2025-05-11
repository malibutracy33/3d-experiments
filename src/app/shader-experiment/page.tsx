// src/app/shader-experiment/page.tsx
import ShaderCanvas from "../components/ShaderCanvas";

export default function ShaderExperimentPage() {
  return (
    <main className="w-screen h-screen overflow-hidden">
      {" "}
      {/* Ensure it takes full screen */}
      <ShaderCanvas imageUrl="/andrew.webp" /> {/* Pass image URL as a prop */}
    </main>
  );
}
