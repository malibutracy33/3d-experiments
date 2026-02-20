// 2D Value Noise texture displacement shader
// random() and noise() based on Morgan McGuire @morgan3d
// https://www.shadertoy.com/view/4dS3Wd
// Via The Book of Shaders - Patricio Gonzalez Vivo & Jen Lowe
// https://thebookofshaders.com/11/

"use client";

import React, { useRef, useMemo } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";

// ShaderMaterial types for JSX
declare module "@react-three/fiber" {
  interface ThreeElements {
    shaderMaterial: ThreeElements["meshStandardMaterial"] & {
      vertexShader: string;
      fragmentShader: string;
      uniforms: { [key: string]: THREE.IUniform<any> };
    };
  }
}

// === Shaders ===
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uResolution;

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  float noise(vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);

    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));

    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) +
           (c - a) * u.y * (1.0 - u.x) +
           (d - b) * u.y * u.x;
  }

  void main() {
    vec2 uv = vUv;

    float noiseFrequency = 5.0;
    float noiseSpeed = 0.3;
    float noiseStrength = 0.01;

    vec2 noiseUv = uv * noiseFrequency + vec2(uTime * noiseSpeed, uTime * noiseSpeed * 0.7);
    float displacement = noise(noiseUv) * noiseStrength;

    vec2 displacedUv = uv + vec2(displacement, displacement * 0.5);
    vec4 textureColor = texture2D(uTexture, displacedUv);

    gl_FragColor = textureColor;
  }
`;

interface ShaderThreeProps {
  imageUrl: string;
  position?: [number, number, number];
}

const ShaderThree: React.FC<ShaderThreeProps> = ({
  imageUrl,
  position = [0, 0, 0],
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, imageUrl);
  const { viewport } = useThree();
  const scale: [number, number, number] = [viewport.width, viewport.height, 1];

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0.0 },
      uTexture: { value: texture },
      uResolution: {
        value: new THREE.Vector2(window.innerWidth, window.innerHeight),
      },
    }),
    [texture],
  );

  useFrame((state) => {
    if (
      meshRef.current &&
      meshRef.current.material instanceof THREE.ShaderMaterial
    ) {
      meshRef.current.material.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        attach="material"
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
};

export default ShaderThree;
