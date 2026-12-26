"use client";

import { useMemo } from "react";
import * as THREE from "three";

interface CorridorArchProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export default function CorridorArch({
  position,
  rotation = [0, 0, 0],
}: CorridorArchProps) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();

    shape.moveTo(-1.65, 0);
    shape.lineTo(-1.65, 2.65);

    shape.absarc(
      0, 2.65, 1.65,
      Math.PI, 0, true
    );

    shape.lineTo(1.65, 0);
    shape.lineTo(1.42, 0);
    shape.lineTo(1.42, 2.65);

    shape.absarc(
      0, 2.65, 1.42,
      0, Math.PI, false
    );

    shape.lineTo(-1.42, 0);
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 2,
      curveSegments: 48,
    });
  }, []);

  return (
    <group
      position={position}
      rotation={rotation}
    >
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#C4A579"
          metalness={0.65}
          roughness={0.35}
        />
      </mesh>

      {[-1.65, 1.65].map((x) => (
        <group key={x} position={[x, 0, 0.1]}>
          <mesh position={[0, 1.35, 0]}>
            <cylinderGeometry
              args={[0.13, 0.18, 2.7, 20]}
            />
            <meshStandardMaterial
              color="#92764C"
              metalness={0.5}
              roughness={0.4}
            />
          </mesh>

          <mesh position={[0, 0.1, 0]}>
            <boxGeometry args={[0.5, 0.2, 0.5]} />
            <meshStandardMaterial color="#C4A579" />
          </mesh>

          <mesh position={[0, 2.65, 0]}>
            <boxGeometry args={[0.45, 0.16, 0.4]} />
            <meshStandardMaterial color="#C4A579" />
          </mesh>
        </group>
      ))}
    </group>
  );
}