"use client";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import RotatingSphere from "./RotatingSphere";

export default function SphereMovement() {
  return (
    <>
      <Environment preset="sunset" background backgroundBlurriness={0.8} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <RotatingSphere />
    </>
  );
}
