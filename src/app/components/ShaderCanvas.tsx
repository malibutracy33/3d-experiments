// src/components/ShaderCanvas.tsx
"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";
// No OrbitControls needed for a static full-screen effect unless you want to debug camera

// Basic Vertex Shader (passes through UVs and position)
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Basic Fragment Shader (starts by just displaying the texture)
// We will add distortion to this.
const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uTexture; // Our image
  uniform float uTime;        // Time for animation
  uniform vec2 uResolution;  // Canvas resolution for aspect correction if needed

  // Simple 2D noise function (from a common source, like Book of Shaders)
  // Returns a float between 0.0 and 1.0
  float random(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  // Value noise (smoother than raw random)
  float noise(vec2 st) {
      vec2 i = floor(st);
      vec2 f = fract(st);

      float a = random(i);
      float b = random(i + vec2(1.0, 0.0));
      float c = random(i + vec2(0.0, 1.0));
      float d = random(i + vec2(1.0, 1.0));

      vec2 u = f * f * (3.0 - 2.0 * f); // Smoothstep
      return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.y * u.x;
  }


  void main() {
    vec2 uv = vUv;

    // --- Simple Distortion Effect ---
    // 1. Create a displacement value based on noise and time
    float noiseFrequency = 5.0; // How dense the noise pattern is
    float noiseSpeed = 0.3;    // How fast the noise pattern animates
    float noiseStrength = 0.01; // How much the image is distorted

    // Animate noise coordinates
    vec2 noiseUv = uv * noiseFrequency + vec2(uTime * noiseSpeed, uTime * noiseSpeed * 0.7);
    float displacement = noise(noiseUv) * noiseStrength;

    // 2. Apply displacement to the texture coordinates
    vec2 displacedUv = uv + vec2(displacement, displacement * 0.5); // Distort more horizontally

    // 3. Sample the texture with the displaced coordinates
    vec4 textureColor = texture2D(uTexture, displacedUv);
    
    // Optional: Add a bit of the noise pattern as an overlay
    // float noiseOverlay = noise(uv * 20.0 + uTime * 0.1) * 0.1;
    // textureColor.rgb += noiseOverlay;


    gl_FragColor = textureColor;
    // gl_FragColor = vec4(uv, 0.0, 1.0); // Debug: Show UVs
    // gl_FragColor = vec4(displacement, displacement, displacement, 1.0); // Debug: Show displacement map
  }
`;

interface ShaderCanvasProps {
  imageUrl: string;
}

const ShaderCanvas: React.FC<ShaderCanvasProps> = ({ imageUrl }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const currentMount = mountRef.current;

    const scene = new THREE.Scene();

    // Orthographic camera for 2D plane that fills the screen
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1; // Position camera

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(imageUrl, () => {
      // Optional: if you need to do something once texture is loaded
      // e.g., adjust aspect ratio of the plane or shader uniforms
      if (shaderMaterial) {
        shaderMaterial.uniforms.uResolution.value.x = currentMount.clientWidth;
        shaderMaterial.uniforms.uResolution.value.y = currentMount.clientHeight;
        // You might want to pass texture aspect ratio to shader if you want to preserve it
      }
    });
    texture.wrapS = THREE.RepeatWrapping; // Optional: for tiling if UVs go out of 0-1
    texture.wrapT = THREE.RepeatWrapping;

    const shaderMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0.0 },
        uTexture: { value: texture },
        uResolution: {
          value: new THREE.Vector2(
            currentMount.clientWidth,
            currentMount.clientHeight
          ),
        },
      },
    });

    // A plane that covers the entire screen/camera view
    const geometry = new THREE.PlaneGeometry(2, 2); // Covers -1 to 1 in X and Y
    const plane = new THREE.Mesh(geometry, shaderMaterial);
    scene.add(plane);

    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId.current = requestAnimationFrame(animate);
      shaderMaterial.uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (currentMount) {
        camera.updateProjectionMatrix(); // Ortho might not need this if bounds don't change relatively
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
        shaderMaterial.uniforms.uResolution.value.x = currentMount.clientWidth;
        shaderMaterial.uniforms.uResolution.value.y = currentMount.clientHeight;
      }
    };
    window.addEventListener("resize", handleResize);

    // Initial size set
    handleResize();

    return () => {
      if (animationFrameId.current)
        cancelAnimationFrame(animationFrameId.current);
      window.removeEventListener("resize", handleResize);
      if (currentMount && renderer.domElement.parentNode === currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      shaderMaterial.dispose();
      texture.dispose();
      console.log("ShaderCanvas disposed");
    };
  }, [imageUrl]); // Re-run effect if imageUrl changes

  return <div ref={mountRef} className="w-full h-full" />;
};

export default ShaderCanvas;
