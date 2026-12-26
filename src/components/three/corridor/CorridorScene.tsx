"use client";

import type { RefObject } from "react";

import CoutureExhibit from "./CoutureExhibit";
import CorridorCamera from "./CorridorCamera";

import {
  corridorStages,
  CORRIDOR,
} from "@/data/corridor";

interface CorridorSceneProps {
  progress: RefObject<number>;
}

export default function CorridorScene({
  progress,
}: CorridorSceneProps) {
  return (
    <>
      <color
        attach="background"
        args={["#0C2119"]}
      />

      <fog
        attach="fog"
        args={["#0C2119", 18, 48]}
      />

      <ambientLight intensity={1.4} />

      <directionalLight
        position={[0, 5, 8]}
        intensity={2}
        color="#FFF1D7"
      />

      <CorridorCamera progress={progress} />

      {/* Floor */}

      <mesh
        position={[0, -0.1, -14]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[9, 40]} />

        <meshStandardMaterial
          color="#A99578"
          roughness={0.32}
          metalness={0.12}
        />
      </mesh>

      {/* Floor detailing */}

      {Array.from({ length: 20 }, (_, index) => (
        <mesh
          key={index}
          position={[0, -0.085, 5 - index * 2]}
        >
          <boxGeometry args={[9, 0.01, 0.018]} />

          <meshStandardMaterial
            color="#6E604C"
          />
        </mesh>
      ))}

      {[-3, -1.5, 0, 1.5, 3].map((x) => (
        <mesh
          key={x}
          position={[x, -0.08, -14]}
        >
          <boxGeometry args={[0.018, 0.01, 40]} />
          <meshStandardMaterial color="#6E604C" />
        </mesh>
      ))}

      {/* Side walls */}

      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh
            position={[
              side * 4.5,
              CORRIDOR.height / 2,
              -14,
            ]}
          >
            <boxGeometry
              args={[0.3, CORRIDOR.height, 40]}
            />

            <meshStandardMaterial
              color="#17382A"
              roughness={0.8}
            />
          </mesh>

          {/* Gold wall mouldings */}

          {[0.35, 4.9, 5.4].map((y) => (
            <mesh
              key={y}
              position={[side * 4.3, y, -14]}
            >
              <boxGeometry
                args={[0.12, 0.08, 40]}
              />

              <meshStandardMaterial
                color="#C4A579"
                metalness={0.6}
                roughness={0.4}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Ceiling */}

      <mesh position={[0, 5.8, -14]}>
        <boxGeometry args={[9, 0.2, 40]} />

        <meshStandardMaterial
          color="#20372B"
          roughness={0.8}
        />
      </mesh>

      {/* Couture exhibits */}

      {corridorStages.map((stage, index) => {
        const z = -2 - index * CORRIDOR.spacing;

        return (
          <group key={stage.title}>
            <CoutureExhibit
              image={stage.leftImage}
              position={[-4.12, 0.25, z]}
              rotation={[0, Math.PI / 2, 0]}
            />

            <CoutureExhibit
              image={stage.rightImage}
              position={[4.12, 0.25, z]}
              rotation={[0, -Math.PI / 2, 0]}
            />

            {/* Architectural ceiling beams */}

            <mesh position={[0, 5.45, z]}>
              <boxGeometry args={[9, 0.45, 0.5]} />

              <meshStandardMaterial
                color="#49121F"
              />
            </mesh>

            <mesh position={[0, 5.2, z]}>
              <boxGeometry args={[9, 0.06, 0.55]} />

              <meshStandardMaterial
                color="#C4A579"
                metalness={0.65}
                roughness={0.35}
              />
            </mesh>

            {/* Ceiling lighting */}

            <pointLight
              position={[0, 5, z]}
              color="#FFE4BA"
              intensity={20}
              distance={12}
              decay={2}
            />
          </group>
        );
      })}

      {/* End wall */}

      <mesh position={[0, 2.9, -33]}>
        <boxGeometry args={[9, 5.8, 0.4]} />
        <meshStandardMaterial color="#17382A" />
      </mesh>

      {/* Atelier entrance */}

      <mesh position={[0, 2.1, -32.7]}>
        <boxGeometry args={[3, 4.2, 0.15]} />

        <meshStandardMaterial
          color="#49121F"
          roughness={0.6}
        />
      </mesh>

      {[-1.5, 1.5].map((x) => (
        <mesh
          key={x}
          position={[x, 2.1, -32.55]}
        >
          <boxGeometry args={[0.08, 4.2, 0.1]} />

          <meshStandardMaterial
            color="#C4A579"
            metalness={0.7}
          />
        </mesh>
      ))}
    </>
  );
}