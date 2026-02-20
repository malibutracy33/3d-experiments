// UV-space box overlay shader
// Original implementation - no external algorithms used
"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

// Vertex Shader can remain the same
const vertexShaderOverlay = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Fragment shader now works with normalized coordinates
const fragmentShaderOverlay = `
  #ifdef GL_ES
  precision mediump float;
  #endif

  uniform vec2 u_resolution; // You might still want this for other effects
  uniform vec2 u_center;     // Center of the box (normalized, e.g., 0.5, 0.5)
  uniform vec2 u_size;       // Size of the box (normalized, e.g., 0.2, 0.3)
  varying vec2 vUv;

  void main() {
    vec2 halfSize = u_size * 0.5;
    // Check if the current UV coordinate is within the defined box
    bool inBoxX = vUv.x > u_center.x - halfSize.x && vUv.x < u_center.x + halfSize.x;
    bool inBoxY = vUv.y > u_center.y - halfSize.y && vUv.y < u_center.y + halfSize.y;

    if (inBoxX && inBoxY) {
      // Inside the box
      gl_FragColor = vec4(0.0, 0.0, 0.5, 0.5); // Blue, semi-transparent
    } else {
      // Outside the box
      gl_FragColor = vec4(0.5, 0.0, 0.0, 0.5); // Red, semi-transparent
    }
  }
`;

interface ShaderOverlayProps {
  width: number; // as a normalized value (0.0 to 1.0)
  height: number; // as a normalized value (0.0 to 1.0)
  centerX: number; // as a normalized value (0.0 to 1.0)
  centerY: number; // as a normalized value (0.0 to 1.0)
}

const ShaderOverlay: React.FC<ShaderOverlayProps> = ({
  width,
  height,
  centerX,
  centerY,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size, viewport } = useThree(); // Get screen size and viewport

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: vertexShaderOverlay,
      fragmentShader: fragmentShaderOverlay,
      transparent: true,
      uniforms: {
        u_resolution: { value: new THREE.Vector2(size.width, size.height) },
        u_center: { value: new THREE.Vector2(centerX, centerY) },
        u_size: { value: new THREE.Vector2(width, height) },
      },
    });
  }, [width, height, centerX, centerY, size]); // size is a dependency

  // Update uniforms on resize if needed
  useEffect(() => {
    shaderMaterial.uniforms.u_resolution.value.set(size.width, size.height);
    // You could also update other uniforms here if they depend on size
  }, [size, shaderMaterial]);

  return (
    // Scale mesh to fill the viewport
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <primitive object={shaderMaterial} />
    </mesh>
  );
};

export default ShaderOverlay;
