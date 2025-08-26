"use client";
import { Canvas } from "@react-three/fiber";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

// 3D Effects
import ShaderOne from "./noiseShader/ShaderOne";
import ShaderTwo from "./noiseShader/ShaderTwo";
import ShaderThree from "./noiseShader/ShaderThree";
import ShaderGrain from "./grainShader/ShaderGrain";
import SphereMovement from "./threeShaderTut/SphereMovement";
import InteractiveSphere from "./threeShaderTut/InteractiveSphere";
import ShaderOverlay from "./grainShader/ShaderOverlay";

export default function Scene() {
  const pathname = usePathname();

  // Route-based effect switching logic
  const getCurrentEffect = () => {
    switch (pathname) {
      case "/shader-one":
        return <ShaderOne imageUrl="/andrew.webp" />;
      case "/shader-two":
        return <ShaderTwo imageUrl="/andrew.webp" />;
      case "/shader-three":
        return <ShaderThree imageUrl="/andrew.webp" />;
      case "/shader-grain":
        return (
          <>
            <ShaderGrain
              imageUrl="/andrew.webp"
              grainAmount={0.1}
              grainSize={2.0}
            />
            <ShaderOverlay
              width={0.5}
              height={0.3}
              centerX={0.5}
              centerY={0.5}
            />
          </>
        );
      case "/sphere-movement":
        return <SphereMovement />;
      case "/sphere-interactive":
        return <InteractiveSphere />;

      default:
        return null;
    }
  };

  return (
    <>
      <Canvas className="fixed top-0 left-0 w-screen h-screen">
        <Suspense fallback={null}>{getCurrentEffect()}</Suspense>
      </Canvas>
      <div className="relative z-10"></div>
    </>
  );
}
