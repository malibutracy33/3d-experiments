"use client";
// random() and noise() based on Morgan McGuire @morgan3d
// https://www.shadertoy.com/view/4dS3Wd
// Via The Book of Shaders - thebookofshaders.com

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Vertex Shader can remain the same
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Fragment Shader for film grain can remain the same
const fragmentShaderGrain = `
  #ifdef GL_ES
  precision mediump float;
  #endif

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform sampler2D uTexture;
  uniform float u_grain_amount;
  uniform float u_grain_size;

  varying vec2 vUv;

  float random(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv;
    vec4 originalColor = texture2D(uTexture, uv);
    float timeFactor = fract(u_time * 10.0);
    float grain = random(uv * u_grain_size + vec2(timeFactor)) * 2.0 - 1.0;
    vec3 grainedColor = originalColor.rgb + vec3(grain * u_grain_amount);
    grainedColor = clamp(grainedColor, 0.0, 1.0);
    gl_FragColor = vec4(grainedColor, originalColor.a);
  }
`;

interface ShaderGrainProps {
  imageUrl: string;
  grainAmount?: number;
  grainSize?: number;
}

const ShaderGrain: React.FC<ShaderGrainProps> = ({
  imageUrl,
  grainAmount = 0.05,
  grainSize = 1.5,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size, viewport } = useThree(); // Get screen size and viewport
  const texture = useLoader(THREE.TextureLoader, imageUrl);

  const shaderMaterial = useMemo(() => {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;

    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader: fragmentShaderGrain,
      uniforms: {
        u_time: { value: 0.0 },
        u_resolution: { value: new THREE.Vector2(size.width, size.height) },
        uTexture: { value: texture },
        u_grain_amount: { value: grainAmount },
        u_grain_size: { value: grainSize },
      },
    });
  }, [texture, grainAmount, grainSize, size]); // size is a dependency

  // Update resolution on resize
  useEffect(() => {
    shaderMaterial.uniforms.u_resolution.value.set(size.width, size.height);
  }, [size, shaderMaterial]);

  useFrame((state) => {
    if (shaderMaterial) {
      shaderMaterial.uniforms.u_time.value = state.clock.elapsedTime;
    }
  });

  return (
    // Scale mesh to fill the viewport
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <primitive object={shaderMaterial} />
    </mesh>
  );
};

export default ShaderGrain;
