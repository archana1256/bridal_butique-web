"use client";

import { Suspense } from "react";
import type { RefObject } from "react";
import { Canvas } from "@react-three/fiber";

import CorridorScene from "./CorridorScene";

interface FashionCorridorProps {
  progress: RefObject<number>;
}

export default function FashionCorridor({
  progress,
}: FashionCorridorProps) {
  return (
    <div className="absolute inset-0 bg-emerald">
      <Canvas
        dpr={[1, 1.5]}
        camera={{
          position: [0, 2.5, 4],
          fov: 75,
          near: 0.1,
          far: 80,
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
        }}
        fallback={
          <div className="flex h-full items-center justify-center text-ivory">
            Your device does not support the 3D experience.
          </div>
        }
      >
        <Suspense fallback={null}>
          <CorridorScene progress={progress} />
        </Suspense>
      </Canvas>
    </div>
  );
}