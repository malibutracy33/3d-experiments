// src/components/ShaderCanvas.tsx
"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv; // We'll pass texture coordinates from here
  void main() {
    vUv = uv; // uv are the default texture coordinates from PlaneGeometry (0,0 to 1,1)
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// --- Using your provided noise shader, adapted to displace a texture ---
const fragmentShader = `
  #ifdef GL_ES
  precision mediump float; // Good practice for WebGL ES
  #endif

  // Uniforms from your example (and our existing ones)
  uniform vec2 u_resolution; // Renamed from uResolution for consistency with your snippet
  // uniform vec2 u_mouse; // We can add this later if you want mouse interaction
  uniform float u_time;     // Renamed from uTime for consistency

  uniform sampler2D uTexture; // Our image texture
  varying vec2 vUv;          // Texture coordinates from vertex shader

  // 2D Random (from your snippet)
  float random (in vec2 st) {
      return fract(sin(dot(st.xy,
                           vec2(12.9898,78.233)))
                   * 43758.5453123);
  }

  // 2D Noise based on Morgan McGuire @morgan3d (from your snippet)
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

interface ShaderCanvasProps {
  imageUrl: string;
}

const NoiseCanvas: React.FC<ShaderCanvasProps> = ({ imageUrl }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const currentMount = mountRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(imageUrl);
    texture.wrapS = THREE.RepeatWrapping; // Good for when displaced UVs go out of bounds
    texture.wrapT = THREE.RepeatWrapping;

    const shaderMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        // Match uniform names used in your new fragment shader
        u_time: { value: 0.0 },
        u_resolution: {
          value: new THREE.Vector2(
            currentMount.clientWidth,
            currentMount.clientHeight
          ),
        },
        // u_mouse: { value: new THREE.Vector2(0,0) }, // Add if you want mouse interaction
        uTexture: { value: texture }, // Our image texture uniform
      },
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const plane = new THREE.Mesh(geometry, shaderMaterial);
    scene.add(plane);

    const clock = new THREE.Clock();

    // Optional: Mouse tracking for u_mouse uniform
    // const mousePosition = new THREE.Vector2();
    // const handleMouseMove = (event: MouseEvent) => {
    //   mousePosition.x = (event.clientX / currentMount.clientWidth) * 2 - 1;
    //   mousePosition.y = -(event.clientY / currentMount.clientHeight) * 2 + 1;
    //   shaderMaterial.uniforms.u_mouse.value = mousePosition;
    // };
    // if (currentMount) currentMount.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      animationFrameId.current = requestAnimationFrame(animate);
      shaderMaterial.uniforms.u_time.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (currentMount) {
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
        shaderMaterial.uniforms.u_resolution.value.x = currentMount.clientWidth;
        shaderMaterial.uniforms.u_resolution.value.y =
          currentMount.clientHeight;
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      if (animationFrameId.current)
        cancelAnimationFrame(animationFrameId.current);
      window.removeEventListener("resize", handleResize);
      // if (currentMount) currentMount.removeEventListener('mousemove', handleMouseMove);
      if (currentMount && renderer.domElement.parentNode === currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      shaderMaterial.dispose();
      texture.dispose();
    };
  }, [imageUrl]);

  return <div ref={mountRef} className="w-full h-full" />;
};

export default NoiseCanvas;
