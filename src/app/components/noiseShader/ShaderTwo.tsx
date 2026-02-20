// 2D Value Noise displacement shader
// random() and noise() based on Morgan McGuire @morgan3d
// https://www.shadertoy.com/view/4dS3Wd
// Via The Book of Shaders - Patricio Gonzalez Vivo & Jen Lowe
// https://thebookofshaders.com/11/
"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv; // uv are the default texture coordinates from PlaneGeometry (0,0 to 1,1)
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  #ifdef GL_ES
  precision mediump float; // Good practice for WebGL ES
  #endif

  // Uniforms from your example (and our existing ones)
  uniform vec2 u_resolution; // Renamed from uResolution for consistency with your snippet
  // uniform vec2 u_mouse; // Add this later if you want mouse interaction
  uniform float u_time;     // Renamed from uTime for consistency

  uniform sampler2D uTexture; // Image texture
  varying vec2 vUv;          // Texture coordinates from vertex shader

  // 2D Random (from your snippet)
  float random (in vec2 st) {
      return fract(sin(dot(st.xy,
                           vec2(12.9898,78.233)))
                   * 43758.5453123);
  }

  // 2D Noise based on Morgan McGuire @morgan3d
  float noise (in vec2 st) {
      vec2 i = floor(st);
      vec2 f = fract(st);

      float a = random(i);
      float b = random(i + vec2(1.0, 0.0));
      float c = random(i + vec2(0.0, 1.0));
      float d = random(i + vec2(1.0, 1.0));

      vec2 u = f*f*(3.0-2.0*f); // Smooth Interpolation (Cubic Hermine Curve)
      return mix(a, b, u.x) +
              (c - a)* u.y * (1.0 - u.x) +
              (d - b) * u.x * u.y;
  }

  void main() {
    // Use vUv (0.0-1.0 range) from vertex shader for texture mapping
    vec2 uv = vUv; 
    
    // --- Parameters for noise-based displacement ---
    float noiseScale = 5.0;    // How "zoomed in" the noise pattern is (matches st*5.0 from your example)
    float animationSpeed = 0.5; // How fast the noise pattern animates
    float displacementStrength = 0.05; // How much the image is distorted

    // Calculate animated noise coordinates
    // We use uv (which is 0-1) and then scale it.
    // Add u_time to one or both components of noiseCoords for animation.
    vec2 noiseCoords = uv * noiseScale;
    noiseCoords.x += u_time * animationSpeed;
    noiseCoords.y += u_time * animationSpeed * 0.7; // Slightly different speed for y for more swirly motion

    // Get the noise value (0.0 to 1.0)
    float n = noise(noiseCoords);

    // Map noise from 0-1 range to -1 to 1 range for bidirectional displacement
    float displacement = (n - 0.5) * 2.0; 

    // Apply displacement to the original texture coordinates
    vec2 displacedUv = uv + vec2(displacement * displacementStrength);
    // Or, for different x/y distortion:
    // vec2 displacedUv = uv + vec2(displacement * displacementStrength, 
    //                               (noise(noiseCoords + vec2(5.3, -2.1)) - 0.5) * 2.0 * displacementStrength * 0.7);


    // Sample the main image texture with the displaced coordinates
    vec4 color = texture2D(uTexture, displacedUv);

    gl_FragColor = color;

    // To DEBUG and see the raw noise pattern (like your example):
    // gl_FragColor = vec4(vec3(n), 1.0); 
    
    // To DEBUG and see gl_FragCoord based UVs (like your st):
    // vec2 st = gl_FragCoord.xy/u_resolution.xy; 
    // gl_FragColor = vec4(st.x, st.y, 0.0, 1.0);
  }
`;

interface ShaderTwoProps {
  imageUrl: string;
  position?: [number, number, number];
  scale?: number;
}

const ShaderTwo: React.FC<ShaderTwoProps> = ({
  imageUrl,
  position = [0, 0, 0],
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  // Load texture using R3F's useLoader
  const texture = useLoader(THREE.TextureLoader, imageUrl);

  // Create shader material with memoization
  const shaderMaterial = useMemo(() => {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;

    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        u_time: { value: 0.0 },
        u_resolution: { value: new THREE.Vector2(1, 1) },
        uTexture: { value: texture },
      },
    });
  }, [texture]);
  // resize handling
  useEffect(() => {
    const handleResize = () => {
      shaderMaterial.uniforms.u_resolution.value.set(
        window.innerWidth,
        window.innerHeight,
      );
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [shaderMaterial]);
  const viewport = useThree((state) => state.viewport);
  const scale: [number, number, number] = [viewport.width, viewport.height, 1];

  // Animation loop using R3F's useFrame
  useFrame((state) => {
    if (shaderMaterial) {
      shaderMaterial.uniforms.u_time.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <planeGeometry args={[1, 1]} />
      <primitive object={shaderMaterial} />
    </mesh>
  );
};

export default ShaderTwo;
