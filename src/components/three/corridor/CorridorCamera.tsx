"use client";

import type { RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CorridorCameraProps {
  progress: RefObject<number>;
}

export default function CorridorCamera({
  progress,
}: CorridorCameraProps) {
  useFrame(({ camera }, delta) => {
    const targetZ = THREE.MathUtils.lerp(
      4,
      -28,
      progress.current
    );

    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      targetZ,
      5,
      delta
    );

    camera.position.y = 2.5;
    camera.position.x = 0;

    camera.lookAt(
      0,
      2.5,
      camera.position.z - 10
    );
  });

  return null;
}