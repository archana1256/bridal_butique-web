"use client";

import { useMemo } from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

import CorridorArch from "./CorridorArch";

interface CoutureExhibitProps {
  image: string;
  position: [number, number, number];
  rotation: [number, number, number];
}

export default function CoutureExhibit({
  image,
  position,
  rotation,
}: CoutureExhibitProps) {
  const source = useTexture(image);

  const texture = useMemo(() => {
    const map = source.clone();

    map.colorSpace = THREE.SRGBColorSpace;

    const image = source.image as HTMLImageElement;

const imageAspect =
  image.width / image.height;
    const frameAspect = 2.84 / 4.07;

    if (imageAspect > frameAspect) {
      map.repeat.x = frameAspect / imageAspect;
      map.offset.x = (1 - map.repeat.x) / 2;
    } else {
      map.repeat.y = imageAspect / frameAspect;
      map.offset.y = (1 - map.repeat.y) / 2;
    }

    map.needsUpdate = true;

    return map;
  }, [source]);

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();

    shape.moveTo(-1.42, 0);
    shape.lineTo(-1.42, 2.65);

    shape.absarc(
      0, 2.65, 1.42,
      Math.PI, 0, true
    );

    shape.lineTo(1.42, 0);
    shape.closePath();

    const geo = new THREE.ShapeGeometry(shape, 48);

    const positions = geo.attributes.position;
    const uv = geo.attributes.uv;

    for (let i = 0; i < positions.count; i++) {
      uv.setXY(
        i,
        (positions.getX(i) + 1.42) / 2.84,
        positions.getY(i) / 4.07
      );
    }

    uv.needsUpdate = true;

    return geo;
  }, []);

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 2.15, -0.12]}>
        <boxGeometry args={[3.7, 4.6, 0.18]} />

        <meshStandardMaterial
          color="#300C15"
          roughness={0.85}
        />
      </mesh>

      <mesh
        geometry={geometry}
        position={[0, 0.05, 0.01]}
      >
        <meshBasicMaterial map={texture} />
      </mesh>

      <CorridorArch position={[0, 0, 0.08]} />

      <mesh position={[0, 0.1, 0.2]}>
        <boxGeometry args={[3.7, 0.2, 0.65]} />
        <meshStandardMaterial color="#49121F" />
      </mesh>

      <pointLight
        position={[0, 4.5, 0.7]}
        color="#FFE2B0"
        intensity={5}
        distance={6}
        decay={2}
      />
    </group>
  );
}