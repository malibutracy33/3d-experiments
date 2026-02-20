# 3D Experiments

A collection of Three.js and GLSL experiments built while learning WebGL — shader effects, interactive 3D geometry, and SVG animations, all tied together with a custom routing architecture that seamlessly switches between WebGL and non-WebGL pages.

---

## Experiments

| Route                 | Effect                                                   |
| --------------------- | -------------------------------------------------------- |
| `/shader-one`         | Simplex noise image displacement                         |
| `/shader-two`         | 2D value noise displacement                              |
| `/shader-three`       | Value noise texture distortion                           |
| `/shader-grain`       | Film grain overlay                                       |
| `/sphere-interactive` | Mouse-reactive Perlin noise sphere with velocity damping |
| `/sphere-movement`    | Rotating sphere with Lambertian diffuse shading          |
| `/number-animation`   | SVG path animation — adapted from Oliver Larose          |
| `/letter-animation`   | SVG path animation — extended from `/number-animation`   |

---

## Architecture

A single persistent `<Canvas>` lives in `SceneWrapper`, mounted once in the root layout so it's never torn down between navigations. `Scene.tsx` reads the current route via `usePathname()` and returns the matching effect — keeping WebGL reinitialization off the table entirely.

```ts
// SceneWrapper.tsx — loaded once in layout.tsx
const Scene = dynamic(() => import("@/app/components/Scene"), { ssr: false });

// Scene.tsx — switches effect based on route
const getCurrentEffect = () => {
  switch (pathname) {
    case "/shader-one": return <ShaderOne ... />;
    case "/sphere-interactive": return <InteractiveSphere />;
    // ...
  }
};
```

Routes like `/number-animation` and `/letter-animation` render no canvas effect — the `<Canvas>` is still present but returns `null`, while the SVG animation renders in the HTML layer above it. Getting that transition to work without breaking was the main routing challenge.

---

## Stack

`Next.js` · `TypeScript` · `Three.js` · `@react-three/fiber` · `@react-three/drei` · `GLSL` · `TailwindCSS`

---

## Installation

```bash
git clone https://github.com/malibuta/your-repo.git
cd your-repo
npm install
npm run dev
```

---

## References & Credits

| Shader         | Algorithm                                 | Author                   | Source                                                      |
| -------------- | ----------------------------------------- | ------------------------ | ----------------------------------------------------------- |
| ShaderOne      | 3D Simplex Noise (`snoise`)               | Ian McEwan, Ashima Arts  | [webgl-noise](https://github.com/ashima/webgl-noise)        |
| ShaderTwo      | 2D Value Noise + displacement             | Morgan McGuire @morgan3d | [Shadertoy](https://www.shadertoy.com/view/4dS3Wd)          |
| ShaderThree    | 2D Value Noise + displacement             | Morgan McGuire @morgan3d | [Shadertoy](https://www.shadertoy.com/view/4dS3Wd)          |
| ShaderGrain    | `random()` hash function                  | Morgan McGuire @morgan3d | [Shadertoy](https://www.shadertoy.com/view/4dS3Wd)          |
| ShaderOverlay  | UV-space box logic                        | Original                 | —                                                           |
| SphereMesh     | Classic Perlin Noise (`cnoise`, `pnoise`) | Stefan Gustavson         | [webgl-noise](https://github.com/stegu/webgl-noise)         |
| SphereMesh     | `hsl2rgb`                                 | Inigo Quilez             | [iquilezles.org](https://iquilezles.org/articles/palettes/) |
| RotatingSphere | Lambertian diffuse                        | Standard graphics math   | —                                                           |

- [The Book of Shaders](https://thebookofshaders.com/) — Patricio Gonzalez Vivo & Jen Lowe
- [Inigo Quilez](https://iquilezles.org/)
- [webgl-noise (Ashima Arts)](https://github.com/ashima/webgl-noise)
- [webgl-noise (stegu)](https://github.com/stegu/webgl-noise)

---

**malibutracy33** — frontend developer learning in public.
