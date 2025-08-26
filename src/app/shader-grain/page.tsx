"use client";
import dynamic from "next/dynamic";

const ShaderGrain = dynamic(
  () => import("../components/grainShader/ShaderGrain"),
  {
    ssr: false,
  }
);

const ShaderOverlay = dynamic(
  () => import("../components/grainShader/ShaderOverlay"),
  {
    ssr: false,
  }
) as React.ComponentType<{
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  position?: [number, number, number];
}>;

import React from "react";

export default function GrainPage() {
  return (
    <div className="p-8 text-white pointer-events-none">
      <div className="pointer-events-auto">
        <h1>Shader Grain Demo</h1>
      </div>
    </div>
  );
}
