// src/components/BubbleFrameScene.tsx
"use client";

import React, { useRef, useEffect } from "react";
import { ThreeSceneManager } from "@/lib/ThreeSceneManager"; // Adjust path if needed

const BubbleFrameScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneManagerRef = useRef<ThreeSceneManager | null>(null);

  useEffect(() => {
    if (mountRef.current && !sceneManagerRef.current) {
      console.log("BubbleFrameScene (React): Initializing ThreeSceneManager.");
      const manager = new ThreeSceneManager(mountRef.current);
      sceneManagerRef.current = manager;
      manager.animate(); // Start the animation loop

      const currentManager = manager; // Capture for cleanup

      // Initial resize
      const initialResize = () => {
        if (
          mountRef.current &&
          mountRef.current.clientWidth > 0 &&
          mountRef.current.clientHeight > 0
        ) {
          currentManager.handleResize();
          console.log("BubbleFrameScene (React): Initial resize performed.");
        } else {
          // Retry if dimensions are not yet available
          console.log(
            "BubbleFrameScene (React): Initial dimensions 0, retrying resize shortly."
          );
          setTimeout(initialResize, 200);
        }
      };
      setTimeout(initialResize, 100); // Delay initial resize slightly

      window.addEventListener("resize", currentManager.handleResize);

      return () => {
        console.log("BubbleFrameScene (React): Disposing ThreeSceneManager.");
        window.removeEventListener("resize", currentManager.handleResize);
        currentManager.dispose();
        sceneManagerRef.current = null;
      };
    }
  }, []); // Empty dependency array ensures this runs once on mount and cleans up on unmount

  return (
    <div
      ref={mountRef}
      className="w-full h-full border-2 border-pink-500" // Pink border for the container
      style={{ minHeight: "100px", minWidth: "100px" }} // Ensure it has some dimensions
    />
  );
};

export default BubbleFrameScene;
