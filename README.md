Exploring different effects in a Next.js app —
Switching between pages powered by Three.js/WebGL and others using pure CSS or SVG animations

An interactive multi-page WebGL project built with Next.js, Tailwind, React Three Fiber, and custom GLSL shaders.

This project explores procedural noise, fragment and vertex shaders, grain effects, 3D animation, and interactive elements — all rendered inside a fullscreen WebGL canvas with dynamic route-based scene switching.

Overview

This application renders a single persistent Three.js canvas and dynamically switches shader effects and 3D scenes based on the current route.

Each subpage represents a different visual experiment

The architecture allows clean separation of effects while maintaining a single WebGL context for performance and scalability.

What This Project Demonstrates

Custom GLSL vertex & fragment shaders
Procedural noise functions
Animated uniforms (uTime)
Texture UV displacement
Shader-based grain rendering
React Three Fiber Scene Management
Route-based effect switching
Dynamic client-only rendering with next/dynamic
Suspense-based lazy loading
Custom SVG animation hook for handling multiple animations

Architecture
Single Persistent Canvas
A fullscreen <Canvas> is mounted once and switches content depending on the current route using usePathname().

This approach:

Prevents WebGL reinitialization
Improves performance
Keeps scene logic modular
Makes adding new effects simple
Client-Side Rendering
Three.js runs client-side only to avoid SSR conflicts:
const Scene = dynamic(() => import("@/app/components/Scene"), {
ssr: false,
});

This ensures WebGL is initialized only in the browser.

🧪 Tech Stack

Next.js
React
TypeScript
Three.js
@react-three/fiber
GLSL
TailwindCSS

Purpose

This project was built to:

Deepen understanding of GLSL shaders
Explore procedural animation techniques
Practice integrating Three.js inside a Next.js environment
Experiment with interactive WebGL interfaces
Build a modular and scalable shader system

Possible Improvements

Post-processing effects (Bloom, RGB shift, etc.)
Real-time shader controls (GUI)
Performance optimizations
Additional vertex displacement experiments
More interactive 3D elements
Mobile interaction refinement

📦 Installation
git clone https://github.com/malibuta/your-repo.git
cd your-repo
npm install
npm run dev

Then visit:
http://localhost:3000/shader-one

Author
malibutracy33
Frontend Developer focused on interactive UI, WebGL, and modern frontend architecture.
