// src/lib/ThreeSceneManager.ts
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { MarchingCubes } from "three/examples/jsm/objects/MarchingCubes.js";

// Simple noise function (from previous attempts)
const createNoise3D = (seed = Math.random()) => {
  const random = () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };
  const perm: number[] = [];
  for (let i = 0; i < 256; i++) perm[i] = i;
  for (let i = 0; i < 256; i++) {
    const j = Math.floor(random() * (256 - i)) + i;
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  const p = perm.concat(perm);
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (t: number, a: number, b: number) => a + t * (b - a);
  const grad = (hash: number, x: number, y: number, z: number) => {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  };
  return (x: number, y: number, z: number) => {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const Z = Math.floor(z) & 255;
    x -= Math.floor(x);
    y -= Math.floor(y);
    z -= Math.floor(z);
    const u = fade(x);
    const v = fade(y);
    const w = fade(z);
    const A = p[X] + Y,
      AA = p[A] + Z,
      AB = p[A + 1] + Z;
    const B = p[X + 1] + Y,
      BA = p[B] + Z,
      BB = p[B + 1] + Z;
    return lerp(
      w,
      lerp(
        v,
        lerp(u, grad(p[AA], x, y, z), grad(p[BA], x - 1, y, z)),
        lerp(u, grad(p[AB], x, y - 1, z), grad(p[BB], x - 1, y - 1, z))
      ),
      lerp(
        v,
        lerp(u, grad(p[AA + 1], x, y, z - 1), grad(p[BA + 1], x - 1, y, z - 1)),
        lerp(
          u,
          grad(p[AB + 1], x, y - 1, z - 1),
          grad(p[BB + 1], x - 1, y - 1, z - 1)
        )
      )
    );
  };
};
const noise3D = createNoise3D();

export class ThreeSceneManager {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer | null = null;
  private controls: OrbitControls | null = null;
  private effect: MarchingCubes | null = null;
  private clock: THREE.Clock;
  private animationFrameId: number | null = null;

  private metaballPoints: {
    position: THREE.Vector3;
    strength: number;
    subtract: number;
  }[] = [];

  constructor(private container: HTMLDivElement) {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    this.clock = new THREE.Clock();
    this.init();
  }

  private init() {
    this.scene.background = new THREE.Color(0x333344); // Dark blue/purple scene BG

    this.camera.position.set(0, 0, 15); // Adjusted initial camera

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(
      this.container.clientWidth,
      this.container.clientHeight
    );
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.container.appendChild(this.renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    this.scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0);
    directionalLight.position.set(5, 10, 7.5);
    this.scene.add(directionalLight);

    if (this.renderer) {
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
    }

    this.setupMarchingCubes();
    this.defineMetaballFramePoints(); // Define points for the frame
  }

  private setupMarchingCubes() {
    const resolution = 28; // Moderate resolution
    const material = new THREE.MeshStandardMaterial({
      color: 0x00ff00, // BRIGHT GREEN (for visibility)
      metalness: 0.1,
      roughness: 0.8,
      wireframe: true, // <<<< Key for seeing structure
      side: THREE.DoubleSide, // <<<< Key for visibility
    });

    this.effect = new MarchingCubes(resolution, material, false, false, 50000); // enableUvs=false, enableColors=false, moderate polycount
    this.effect.position.set(0, 0, 0);
    this.effect.scale.set(10, 10, 10); // Overall scale for the effect
    this.effect.isolation = 70; // Isolation value, adjust with strength
    this.scene.add(this.effect);
    console.log("ThreeSceneManager: MarchingCubes initialized");
  }

  private defineMetaballFramePoints() {
    this.metaballPoints = [];
    const frameWidth = 0.8; // Local space width
    const frameHeight = 1.2; // Local space height
    const sphereStrength = 0.5; // STRENGTH of each ball
    const subtractValue = 12; // SUBTRACT value (common for additive)

    const numHorizontal = 3;
    const numVertical = 5;

    // Top edge
    for (let i = 0; i < numHorizontal; i++) {
      this.metaballPoints.push({
        position: new THREE.Vector3(
          THREE.MathUtils.lerp(
            -frameWidth / 2,
            frameWidth / 2,
            i / (numHorizontal - 1)
          ),
          frameHeight / 2,
          0
        ),
        strength: sphereStrength,
        subtract: subtractValue,
      });
    }
    // Bottom edge
    for (let i = 0; i < numHorizontal; i++) {
      this.metaballPoints.push({
        position: new THREE.Vector3(
          THREE.MathUtils.lerp(
            -frameWidth / 2,
            frameWidth / 2,
            i / (numHorizontal - 1)
          ),
          -frameHeight / 2,
          0
        ),
        strength: sphereStrength,
        subtract: subtractValue,
      });
    }
    // Left edge (excluding corners)
    for (let i = 1; i < numVertical - 1; i++) {
      this.metaballPoints.push({
        position: new THREE.Vector3(
          -frameWidth / 2,
          THREE.MathUtils.lerp(
            -frameHeight / 2,
            frameHeight / 2,
            i / (numVertical - 1)
          ),
          0
        ),
        strength: sphereStrength,
        subtract: subtractValue,
      });
    }
    // Right edge (excluding corners)
    for (let i = 1; i < numVertical - 1; i++) {
      this.metaballPoints.push({
        position: new THREE.Vector3(
          frameWidth / 2,
          THREE.MathUtils.lerp(
            -frameHeight / 2,
            frameHeight / 2,
            i / (numVertical - 1)
          ),
          0
        ),
        strength: sphereStrength,
        subtract: subtractValue,
      });
    }
    console.log(
      `ThreeSceneManager: Defined ${this.metaballPoints.length} metaball points.`
    );
  }

  public animate = () => {
    // Make public to be called from React
    this.animationFrameId = requestAnimationFrame(this.animate);
    const delta = this.clock.getDelta();
    const time = this.clock.elapsedTime;

    if (this.controls) this.controls.update(delta);

    if (this.effect && this.metaballPoints.length > 0) {
      this.effect.reset();
      const noiseSpeed = 0.2;
      const noiseStrength = 0.05;

      this.metaballPoints.forEach((point, index) => {
        const ox = point.position.x;
        const oy = point.position.y;
        const oz = point.position.z;

        const dx =
          noise3D(ox * 0.5, oy * 0.5, time * noiseSpeed + index * 0.1) *
          noiseStrength;
        const dy =
          noise3D(oz * 0.5, ox * 0.5, time * noiseSpeed + index * 0.1 + 10) *
          noiseStrength;
        // const dz = noise3D(oy * 0.5, oz * 0.5, time * noiseSpeed + index * 0.1 + 20) * noiseStrength; // Keep it 2D for now

        this.effect?.addBall(
          ox + dx,
          oy + dy,
          oz,
          point.strength,
          point.subtract
        );
      });
    }

    // Log vertex count occasionally
    if (
      this.effect &&
      this.clock.elapsedTime % 2 < delta &&
      this.effect.geometry
    ) {
      // Log every ~2 seconds
      const mcGeometry = this.effect.geometry as THREE.BufferGeometry;
      if (mcGeometry && mcGeometry.attributes.position) {
        console.log(`MC Vertices: ${mcGeometry.attributes.position.count}`);
      }
    }

    if (this.renderer) this.renderer.render(this.scene, this.camera);
  };

  public handleResize = () => {
    if (this.container && this.renderer) {
      this.camera.aspect =
        this.container.clientWidth / this.container.clientHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(
        this.container.clientWidth,
        this.container.clientHeight
      );
    }
  };

  public dispose() {
    if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
    if (this.controls) this.controls.dispose();
    if (this.renderer) {
      this.renderer.dispose();
      if (this.renderer.domElement.parentNode === this.container) {
        this.container.removeChild(this.renderer.domElement);
      }
    }
    // Dispose geometries and materials
    if (this.effect?.geometry) this.effect.geometry.dispose();
    if (this.effect?.material) {
      const mat = this.effect.material as THREE.Material | THREE.Material[];
      if (Array.isArray(mat)) {
        mat.forEach((m) => m.dispose());
      } else {
        mat.dispose();
      }
    }
    this.scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((m) => m.dispose());
          } else {
            object.material.dispose();
          }
        }
      }
    });
    console.log("ThreeSceneManager: Disposed");
  }
}
