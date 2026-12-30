"use client";

import { useMemo } from "react";
import {
  Color,
  ExtrudeGeometry,
  MeshStandardMaterial,
  Quaternion,
  Shape,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type Vec = [number, number, number];

const material = (r: number, g: number, b: number, roughness = 0.55) =>
  new MeshStandardMaterial({ color: new Color(r, g, b), roughness });

/** Every landmark is built from these few colours. Values are linear RGB. */
export const paint = {
  stone: material(0.9, 0.86, 0.78),
  amber: material(0.95, 0.5, 0.2),
  pebble: material(0.42, 0.4, 0.46),
  sand: material(0.7, 0.62, 0.56),
  timber: material(0.92, 0.7, 0.42),
  red: material(0.92, 0.12, 0.09),
  dark: material(0.05, 0.03, 0.03),
  green: material(0.15, 0.6, 0.25),
  yellow: material(0.98, 0.6, 0.06),
  slate: material(0.2, 0.21, 0.27),
  wood: material(0.5, 0.3, 0.17),
  white: material(0.95, 0.93, 0.97),
  violet: material(0.5, 0.25, 0.95),
  coral: material(0.9, 0.36, 0.3),
  pine: material(0.05, 0.32, 0.22),
  screen: material(0.025, 0.05, 0.16),
};
export type Paint = keyof typeof paint;

type Part = { at?: Vec; turn?: Vec; color: Paint };

/** Box given by its half sizes, with rounded edges. */
export function Box({
  size,
  round = 0.004,
  at,
  turn,
  color,
}: Part & { size: Vec; round?: number }) {
  const [x, y, z] = size;
  const geometry = useMemo(
    () => new RoundedBoxGeometry(x * 2, y * 2, z * 2, 3, round),
    [x, y, z, round],
  );
  return (
    <mesh
      castShadow
      receiveShadow
      geometry={geometry}
      material={paint[color]}
      position={at}
      rotation={turn}
    />
  );
}

/** Upright cylinder, or a cone when `top` is 0. */
export function Cylinder({
  r,
  top = r,
  half,
  at,
  turn,
  color,
}: Part & { r: number; top?: number; half: number }) {
  return (
    <mesh
      castShadow
      receiveShadow
      material={paint[color]}
      position={at}
      rotation={turn}
    >
      <cylinderGeometry args={[top, r, half * 2, 28]} />
    </mesh>
  );
}

export function Ball({
  r,
  scale,
  at,
  color,
}: Part & { r: number; scale?: Vec }) {
  return (
    <mesh
      castShadow
      receiveShadow
      material={paint[color]}
      position={at}
      scale={scale}
    >
      <sphereGeometry args={[r, 32, 24]} />
    </mesh>
  );
}

/** Ring, or part of one when `arc` is less than a full turn. */
export function Ring({
  r,
  tube,
  arc = Math.PI * 2,
  at,
  turn,
  color,
}: Part & { r: number; tube: number; arc?: number }) {
  return (
    <mesh castShadow material={paint[color]} position={at} rotation={turn}>
      <torusGeometry args={[r, tube, 10, 40, arc]} />
    </mesh>
  );
}

const UP = new Vector3(0, 1, 0);

/** Round bar between two points. */
export function Bar({
  from,
  to,
  r,
  color,
}: {
  from: Vec;
  to: Vec;
  r: number;
  color: Paint;
}) {
  const [ax, ay, az] = from;
  const [bx, by, bz] = to;
  const { middle, turn, length } = useMemo(() => {
    const a = new Vector3(ax, ay, az);
    const b = new Vector3(bx, by, bz);
    const along = b.clone().sub(a);
    return {
      length: along.length(),
      middle: a.add(b).multiplyScalar(0.5),
      turn: new Quaternion().setFromUnitVectors(UP, along.normalize()),
    };
  }, [ax, ay, az, bx, by, bz]);
  return (
    <mesh
      castShadow
      receiveShadow
      material={paint[color]}
      position={middle}
      quaternion={turn}
    >
      <capsuleGeometry args={[r, length, 6, 16]} />
    </mesh>
  );
}

/** Triangular roof. `half` is half its width and `depth` half its length. */
export function Roof({
  half,
  height,
  depth,
  at,
  color,
}: Part & { half: number; height: number; depth: number }) {
  const geometry = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-half, 0);
    shape.lineTo(half, 0);
    shape.lineTo(0, height);
    shape.closePath();
    const roof = new ExtrudeGeometry(shape, {
      depth: depth * 2,
      bevelEnabled: false,
    });
    roof.translate(0, 0, -depth);
    return roof;
  }, [half, height, depth]);
  return (
    <mesh
      castShadow
      receiveShadow
      geometry={geometry}
      material={paint[color]}
      position={at}
    />
  );
}

/** Flat arch, used for the dog house door. */
export function Arch({
  half,
  height,
  depth,
  at,
  color,
}: Part & { half: number; height: number; depth: number }) {
  const geometry = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-half, 0);
    shape.lineTo(half, 0);
    shape.lineTo(half, height - half);
    shape.absarc(0, height - half, half, 0, Math.PI, false);
    shape.closePath();
    return new ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  }, [half, height, depth]);
  return <mesh geometry={geometry} material={paint[color]} position={at} />;
}
