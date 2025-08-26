"use client";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Mesh, ShaderMaterial } from "three";
import { extend } from "@react-three/fiber";

const vertexShader = `
varying vec3 v_normal; // Varying to pass normal to fragment shader
void main() {
// v_normal = mat3(modelViewMatrix) * vec4(normal, 1.0); here the light is fixed (good if you want to move around OrbitControls)
v_normal = normal; //hard coded light, works fine with rotation
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);

}`;

//
//weird color effect
//
// const fragmentShader = `
// varying vec3 v_normal; // Varying to pass normal to fragment shader
// void main() {
// vec3 lightPos = vec3(2.0,2.0,0.0);
// float diffuseAmount = dot(lightPos, v_normal)
//     gl_FragColor = vec4(v_normal, 1.0); // Set a default color
// }
// `;

const fragmentShader = `
varying vec3 v_normal; // Varying to pass normal to fragment shader
void main() {
vec3 lightPos = vec3(2.0,2.0,0.0);
float diffuseAmount = dot(lightPos, normalize(v_normal)) * 0.3;
    gl_FragColor = vec4(vec3(diffuseAmount), 1.0); // Set a default color
}
`;

// Extend R3F with ShaderMaterial
extend({ ShaderMaterial });

export default function RotatingSphere() {
  const meshRef = useRef<Mesh>(null);
  const shaderRef = useRef<ShaderMaterial>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Rotate the mesh
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }

    // Update shader uniforms if needed
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        ref={shaderRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0.0 },
          uResolution: { value: [window.innerWidth, window.innerHeight] },
        }}
      />
    </mesh>
  );
}
