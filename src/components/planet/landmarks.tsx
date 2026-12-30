"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, type ComponentType } from "react";
import type { Group /* , Mesh */ } from "three";
import { useReducedMotion } from "@/lib/useMediaQuery";
import {
  Arch,
  Ball,
  Bar,
  Box,
  Cylinder,
  Ring,
  Roof,
  // type Paint,
} from "./shapes";

const SIDES = [1, -1] as const;
const CORNERS = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
] as const;

// Hidden for now, with its project.
// function Museum() {
//   const columns = [-2, -1, 0, 1, 2];
//   return (
//     <>
//       <Box size={[0.2, 0.03, 0.14]} at={[0, 0.01, 0]} color="stone" />
//       <Roof
//         half={0.2}
//         height={0.09}
//         depth={0.14}
//         at={[0, 0.2, 0]}
//         color="stone"
//       />
//       <Box size={[0.13, 0.09, 0.08]} at={[0, 0.12, 0]} color="amber" />
//       {columns.map((x) =>
//         SIDES.map((z) => (
//           <Cylinder
//             key={`${x}${z}`}
//             r={0.017}
//             half={0.085}
//             at={[x * 0.075, 0.12, z * 0.11]}
//             color="stone"
//           />
//         )),
//       )}
//     </>
//   );
// }

function Stones() {
  return (
    <>
      <Ball r={0.1} scale={[1.5, 0.8, 1.2]} at={[0, 0.07, 0]} color="pebble" />
      <Ball
        r={0.1}
        scale={[1.05, 0.55, 0.9]}
        at={[0.015, 0.19, 0]}
        color="sand"
      />
      <Ball
        r={0.1}
        scale={[0.7, 0.4, 0.6]}
        at={[-0.005, 0.275, 0]}
        color="pebble"
      />
      <Ball r={0.034} at={[0.005, 0.342, 0]} color="sand" />
    </>
  );
}

function DogHouse() {
  return (
    <>
      <Box size={[0.1, 0.09, 0.12]} at={[0, 0.08, 0]} color="timber" />
      <Roof
        half={0.14}
        height={0.11}
        depth={0.15}
        at={[0, 0.165, 0]}
        color="red"
      />
      <Arch
        half={0.05}
        height={0.135}
        depth={0.004}
        at={[0, -0.005, 0.1185]}
        color="dark"
      />
      <Bar
        from={[-0.025, 0.215, 0.153]}
        to={[0.025, 0.215, 0.153]}
        r={0.009}
        color="white"
      />
      {CORNERS.map(([x, y]) => (
        <Ball
          key={`${x}${y}`}
          r={0.0125}
          at={[x * 0.03, 0.215 + y * 0.009, 0.153]}
          color="white"
        />
      ))}
    </>
  );
}

// Hidden for now, with its project.
// function LetterTiles() {
//   const colors: Paint[] = ["slate", "green", "slate", "yellow"];
//   return colors.map((color, i) => (
//     <Box
//       key={i}
//       size={[0.045, 0.045, 0.045]}
//       round={0.012}
//       at={[i * 0.105 - 0.157, 0.055, 0]}
//       color={color}
//     />
//   ));
// }

function Pencil() {
  return (
    <group rotation={[0, 0, -0.22]}>
      <Cylinder r={0.034} half={0.17} at={[0, 0.2, 0]} color="yellow" />
      <Cylinder
        r={0.034}
        top={0.01}
        half={0.036}
        at={[0, 0.406, 0]}
        color="wood"
      />
      <Cylinder r={0.01} top={0} half={0.014} at={[0, 0.456, 0]} color="dark" />
      <Cylinder r={0.036} half={0.03} at={[0, 0.04, 0]} color="red" />
    </group>
  );
}

function SpeechBubble() {
  return (
    <>
      <Box
        size={[0.17, 0.105, 0.035]}
        round={0.034}
        at={[0, 0.3, 0]}
        color="white"
      />
      <Bar
        from={[-0.08, 0.2, 0]}
        to={[-0.13, 0.05, 0]}
        r={0.022}
        color="white"
      />
      {[-0.075, 0, 0.075].map((x) => (
        <Ball key={x} r={0.019} at={[x, 0.3, 0.035]} color="red" />
      ))}
    </>
  );
}

export function Drone() {
  const rotors = useRef<(Group | null)[]>([]);
  const still = useReducedMotion();
  useFrame((_, delta) => {
    if (still) return;
    for (const rotor of rotors.current)
      if (rotor) rotor.rotation.y += Math.min(delta, 0.05) * 16;
  });
  return (
    <group position={[0, 0.12, 0]}>
      <Box size={[0.055, 0.024, 0.08]} round={0.02} color="slate" />
      <Box
        size={[0.036, 0.012, 0.05]}
        round={0.01}
        at={[0, 0.024, -0.01]}
        color="amber"
      />
      {CORNERS.map(([x, z], i) => (
        <group key={i}>
          <Bar
            from={[0, 0, 0]}
            to={[x * 0.12, 0.012, z * 0.12]}
            r={0.01}
            color="slate"
          />
          <Bar
            from={[x * 0.045, 0, z * 0.05]}
            to={[x * 0.07, -0.085, z * 0.055]}
            r={0.006}
            color="slate"
          />
          <Ring
            r={0.078}
            tube={0.007}
            at={[x * 0.12, 0.03, z * 0.12]}
            turn={[Math.PI / 2, 0, 0]}
            color="stone"
          />
          <Cylinder
            r={0.014}
            half={0.018}
            at={[x * 0.12, 0.03, z * 0.12]}
            color="red"
          />
          <group
            ref={(node) => void (rotors.current[i] = node)}
            position={[x * 0.12, 0.036, z * 0.12]}
            rotation={[0, 0.6 + i, 0]}
          >
            <Box size={[0.072, 0.003, 0.009]} round={0.002} color="white" />
          </group>
        </group>
      ))}
      {SIDES.map((x) => (
        <Bar
          key={x}
          from={[x * 0.07, -0.085, -0.085]}
          to={[x * 0.07, -0.085, 0.085]}
          r={0.007}
          color="slate"
        />
      ))}
      <Ball r={0.026} at={[0, -0.036, 0.062]} color="white" />
      <Ball r={0.014} at={[0, -0.04, 0.082]} color="dark" />
    </group>
  );
}

function Plane() {
  return (
    <group position={[0, 0.1, 0]}>
      <Bar from={[0, 0, -0.15]} to={[0, 0, 0.14]} r={0.04} color="stone" />
      <Box
        size={[0.23, 0.007, 0.045]}
        round={0.006}
        at={[0, -0.005, 0.01]}
        color="red"
      />
      <Box
        size={[0.085, 0.006, 0.024]}
        round={0.005}
        at={[0, 0.02, -0.15]}
        color="red"
      />
      <Box
        size={[0.006, 0.05, 0.026]}
        round={0.005}
        at={[0, 0.055, -0.155]}
        color="red"
      />
      <Ball
        r={0.02}
        scale={[1.3, 1.1, 2.25]}
        at={[0, 0.03, 0.085]}
        color="slate"
      />
      {SIDES.map((x) => (
        <group key={x}>
          <Bar
            from={[x * 0.1, -0.028, -0.01]}
            to={[x * 0.1, -0.028, 0.055]}
            r={0.016}
            color="white"
          />
          <Cylinder
            r={0.03}
            half={0.003}
            at={[x * 0.1, -0.028, 0.074]}
            turn={[Math.PI / 2, 0, 0]}
            color="slate"
          />
        </group>
      ))}
    </group>
  );
}

// Hidden for now, with its project.
// function NodeTree() {
//   return (
//     <>
//       <Ball r={0.046} at={[0, 0.4, 0]} color="amber" />
//       {SIDES.map((s) => (
//         <group key={s}>
//           <Bar
//             from={[0, 0.4, 0]}
//             to={[s * 0.13, 0.25, 0]}
//             r={0.009}
//             color="white"
//           />
//           <Ball r={0.04} at={[s * 0.13, 0.25, 0]} color="violet" />
//           {SIDES.map((t) => (
//             <group key={t} position={[s * 0.13, 0.25, 0]}>
//               <Bar
//                 from={[0, 0, 0]}
//                 to={[t * 0.065, -0.15, 0]}
//                 r={0.008}
//                 color="white"
//               />
//               <Ball r={0.035} at={[t * 0.065, -0.15, 0]} color="green" />
//             </group>
//           ))}
//         </group>
//       ))}
//     </>
//   );
// }

// Hidden for now, with its project.
// function Candle() {
//   const flame = useRef<Mesh>(null);
//   const still = useReducedMotion();
//   useFrame(({ clock }) => {
//     if (!flame.current || still) return;
//     const t = clock.elapsedTime;
//     flame.current.scale.y =
//       1.9 + Math.sin(t * 9) * 0.14 + Math.sin(t * 23) * 0.08;
//   });
//   return (
//     <>
//       <Cylinder r={0.1} half={0.014} at={[0, 0.015, 0]} color="wood" />
//       <Cylinder r={0.05} half={0.105} at={[0, 0.13, 0]} color="white" />
//       <Bar from={[0, 0.235, 0]} to={[0, 0.26, 0]} r={0.004} color="dark" />
//       <mesh ref={flame} position={[0, 0.3, 0]} scale={[1, 1.9, 1]}>
//         <sphereGeometry args={[0.024, 20, 16]} />
//         <meshBasicMaterial color={[2.6, 1.5, 0.5]} />
//       </mesh>
//     </>
//   );
// }

/** For a project flown by voice: a microphone with sound waves on both sides. */
function Microphone() {
  return (
    <>
      <Cylinder r={0.085} half={0.014} at={[0, 0.015, 0]} color="slate" />
      <Bar from={[0, 0.03, 0]} to={[0, 0.16, 0]} r={0.013} color="slate" />
      <Cylinder
        r={0.034}
        top={0.052}
        half={0.055}
        at={[0, 0.2, 0]}
        color="stone"
      />
      <Ball r={0.072} scale={[1, 1.12, 1]} at={[0, 0.315, 0]} color="red" />
      <Ring
        r={0.071}
        tube={0.009}
        at={[0, 0.305, 0]}
        turn={[Math.PI / 2, 0, 0]}
        color="stone"
      />
      {[0, Math.PI].map((side) =>
        [0.125, 0.17].map((r) => (
          <Ring
            key={`${side}${r}`}
            r={r}
            tube={0.0085}
            arc={1.3}
            at={[0, 0.31, 0]}
            turn={[0, 0, side - 0.65]}
            color="amber"
          />
        )),
      )}
    </>
  );
}

const CUBE = 0.068;

/** A screen with a cube coming out of it: solid inside, wireframe outside. */
function ModelViewer() {
  const cube = useRef<Group>(null);
  const still = useReducedMotion();
  useFrame((_, delta) => {
    if (cube.current && !still)
      cube.current.rotation.y += Math.min(delta, 0.05) * 0.6;
  });
  return (
    <>
      <Box size={[0.085, 0.01, 0.055]} at={[0, 0.012, 0]} color="stone" />
      <Bar from={[0, 0.02, 0]} to={[0, 0.12, 0]} r={0.016} color="stone" />
      <Box
        size={[0.2, 0.13, 0.014]}
        round={0.012}
        at={[0, 0.24, 0]}
        color="stone"
      />
      <Box
        size={[0.183, 0.113, 0.004]}
        round={0.003}
        at={[0, 0.24, 0.013]}
        color="screen"
      />
      <group position={[0, 0.24, 0.1]} rotation={[0.45, 0, 0]}>
        <group ref={cube} rotation={[0, 0.6, 0]}>
          <Box size={[0.04, 0.04, 0.04]} color="coral" />
          {CORNERS.map(([a, b]) => {
            const [x, y] = [a * CUBE, b * CUBE];
            return (
              <group key={`${a}${b}`}>
                <Bar
                  from={[x, y, -CUBE]}
                  to={[x, y, CUBE]}
                  r={0.006}
                  color="white"
                />
                <Bar
                  from={[x, -CUBE, y]}
                  to={[x, CUBE, y]}
                  r={0.006}
                  color="white"
                />
                <Bar
                  from={[-CUBE, x, y]}
                  to={[CUBE, x, y]}
                  r={0.006}
                  color="white"
                />
              </group>
            );
          })}
        </group>
      </group>
    </>
  );
}

/** For a star finder: a telescope on a tripod, aimed at a small constellation. */
function Telescope() {
  const stars = [
    [0.02, 0.5, 0.026],
    [0.12, 0.44, 0.02],
    [0.19, 0.53, 0.032],
  ] as const;
  return (
    <>
      {[0.5, 2.6, 4.7].map((angle) => (
        <Bar
          key={angle}
          from={[0, 0.2, 0]}
          to={[Math.sin(angle) * 0.12, 0, Math.cos(angle) * 0.12]}
          r={0.012}
          color="wood"
        />
      ))}
      <Ball r={0.032} at={[0, 0.21, 0]} color="slate" />
      <group position={[0, 0.25, 0]} rotation={[0, 0, -0.95]}>
        <Cylinder r={0.04} half={0.1} at={[0, -0.03, 0]} color="white" />
        <Cylinder r={0.052} half={0.05} at={[0, 0.11, 0]} color="white" />
        <Cylinder r={0.058} half={0.012} at={[0, 0.16, 0]} color="coral" />
        <Cylinder r={0.045} half={0.004} at={[0, 0.172, 0]} color="screen" />
        <Cylinder r={0.045} half={0.012} at={[0, 0.055, 0]} color="coral" />
        <Cylinder r={0.024} half={0.035} at={[0, -0.16, 0]} color="slate" />
      </group>
      {stars.map(([x, y, r], i) => (
        <Ball
          key={i}
          r={r}
          at={[x, y, 0]}
          color={i === 2 ? "amber" : "yellow"}
        />
      ))}
      {stars.slice(1).map(([x, y], i) => (
        <Bar
          key={i}
          from={[stars[i][0], stars[i][1], 0]}
          to={[x, y, 0]}
          r={0.006}
          color="white"
        />
      ))}
    </>
  );
}

export type Landmark = {
  slug: string;
  Model: ComponentType;
  /** Angle down from the north pole, angle around it, and turn on the spot. */
  tilt: number;
  around: number;
  spin: number;
  /** Height above the ground, for things that fly. */
  lift?: number;
  /** Middle of the model, used for clicks and for centring it when opened. */
  middle: number;
  /** Size when opened, and the angles that show it best. */
  big: number;
  pose: [number, number, number];
};

export const landmarks: Landmark[] = [
  {
    slug: "automated-target-lock",
    Model: Drone,
    tilt: 0.91,
    around: 0.02,
    spin: 0.5,
    lift: 0.18,
    middle: 0.12,
    big: 2.5,
    pose: [0.5, -0.5, 0.1],
  },
  {
    slug: "rolling-stones",
    Model: Stones,
    tilt: 1.75,
    around: 0.19,
    spin: 0.5,
    middle: 0.18,
    big: 2.5,
    pose: [0.15, 0.3, 0],
  },
  {
    slug: "communicate",
    Model: SpeechBubble,
    tilt: 0.99,
    around: -1.27,
    spin: 0.85,
    middle: 0.26,
    big: 2.5,
    pose: [0.1, 0.45, 0.08],
  },
  {
    slug: "airline-application",
    Model: Plane,
    tilt: 1.8,
    around: 1.12,
    spin: 2.4,
    lift: 0.16,
    middle: 0.1,
    big: 2.7,
    pose: [0.45, 0.75, 0.15],
  },
  {
    slug: "animal-shelter",
    Model: DogHouse,
    tilt: 0.91,
    around: 1.34,
    spin: -0.75,
    middle: 0.14,
    big: 2.9,
    pose: [0.25, -0.6, 0],
  },
  // Hidden for now.
  // {
  //   slug: "obituary-site",
  //   Model: Candle,
  //   tilt: 1.8,
  //   around: -3.05,
  //   spin: 1,
  //   middle: 0.17,
  //   big: 3,
  //   pose: [0.3, 0, 0],
  // },
  // Hidden for now.
  // {
  //   slug: "museum-database",
  //   Model: Museum,
  //   tilt: 0.1,
  //   around: 0.4,
  //   spin: -0.5,
  //   middle: 0.14,
  //   big: 2.6,
  //   pose: [0.25, 0.55, 0],
  // },
  {
    slug: "notes-app",
    Model: Pencil,
    tilt: 0.99,
    around: 2.61,
    spin: 0.3,
    middle: 0.23,
    big: 2.4,
    pose: [0.15, 0.3, -0.25],
  },
  // Hidden for now.
  // {
  //   slug: "wordle-clone",
  //   Model: LetterTiles,
  //   tilt: 1.7,
  //   around: -0.7,
  //   spin: 0.0,
  //   middle: 0.06,
  //   big: 2.9,
  //   pose: [0.35, -0.4, 0],
  // },
  // Hidden for now.
  // {
  //   slug: "data-structures",
  //   Model: NodeTree,
  //   tilt: 1.8,
  //   around: 2.14,
  //   spin: -0.2,
  //   middle: 0.26,
  //   big: 2.3,
  //   pose: [0.05, 0.35, 0],
  // },
  {
    slug: "redteam-hacks",
    Model: Microphone,
    tilt: 1.8,
    around: -1.89,
    spin: 0.2,
    middle: 0.22,
    big: 2.8,
    pose: [0.2, -0.3, 0],
  },
  {
    slug: "3d-model-viewer",
    Model: ModelViewer,
    tilt: 1.04,
    around: -2.47,
    spin: 0.15,
    middle: 0.2,
    big: 2.7,
    pose: [0.15, 0.4, 0],
  },
  {
    slug: "starfinder",
    Model: Telescope,
    tilt: 1.26,
    around: 0.67,
    spin: 1.15,
    middle: 0.26,
    big: 2.3,
    pose: [0.15, -0.35, 0],
  },
];
