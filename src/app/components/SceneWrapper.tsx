"use client";

import dynamic from "next/dynamic";
import { ReactNode } from "react";

const Scene = dynamic(() => import("@/app/components/Scene"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-gray-800 flex items-center justify-center">
      <div className="text-white">Loading 3D Scene...</div>
    </div>
  ),
});

export default function SceneWrapper() {
  return (
    <div className="fixed inset-0">
      <Scene />
    </div>
  );
}
