"use client";

import {
  createContext,
  useContext,
  useMemo,
  type ComponentType,
  type ReactNode,
} from "react";
import {
  BufferAttribute,
  BufferGeometry,
  DataTexture,
  DoubleSide,
  Euler,
  ExtrudeGeometry,
  LinearFilter,
  LinearMipmapLinearFilter,
  Path,
  Quaternion,
  Shape,
  SRGBColorSpace,
  Vector3,
} from "three";
import { Drone } from "@/components/planet/landmarks";
import {
  Ball,
  Bar,
  Box,
  Cylinder,
  paint,
  Ring,
  type Paint,
} from "@/components/planet/shapes";
import {
  LAYER_PICTURE,
  TARGETS,
  type Bodies,
  type CutSide,
  type Ground as GroundShape,
} from "./bodies";

const SIDES = [1, -1] as const;

/** Flat shape with some thickness. Its middle lies on the plane it is drawn in. */
function Plate({
  points,
  thick,
  hole,
  color,
}: {
  points: [number, number][];
  thick: number;
  hole?: { y: number; r: number };
  color: Paint;
}) {
  // The points are fixed in this file, so the shape is made once.
  const geometry = useMemo(() => {
    const shape = new Shape();
    points.forEach(([x, y], i) =>
      i ? shape.lineTo(x, y) : shape.moveTo(x, y),
    );
    shape.closePath();
    if (hole)
      shape.holes.push(new Path().absarc(0, hole.y, hole.r, 0, Math.PI * 2));
    const bevel = Math.min(0.006, thick / 4);
    const plate = new ExtrudeGeometry(shape, {
      depth: thick - bevel * 2,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: 2,
      curveSegments: 28,
    });
    plate.translate(0, 0, bevel - thick / 2);
    return plate;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <mesh geometry={geometry} material={paint[color]} />;
}

/** The shapes made by the worker, ready for the scene to use. */
export const BodiesContext = createContext<Bodies | null>(null);
const useBodies = () => {
  const bodies = useContext(BodiesContext);
  if (!bodies) throw new Error("The planets have no shapes yet");
  return bodies;
};

function useGeometry(
  part: Omit<GroundShape, "colors"> & {
    colors?: Float32Array;
    uvs?: Float32Array;
  },
) {
  return useMemo(() => {
    const { positions, normals, colors, uvs, index } = part;
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(positions, 3));
    geometry.setAttribute("normal", new BufferAttribute(normals, 3));
    if (colors) geometry.setAttribute("color", new BufferAttribute(colors, 3));
    if (uvs) geometry.setAttribute("uv", new BufferAttribute(uvs, 2));
    geometry.setIndex(new BufferAttribute(index, 1));
    return geometry;
  }, [part]);
}

function Ground({
  shape,
  children,
}: {
  shape: GroundShape;
  children?: ReactNode;
}) {
  const geometry = useGeometry(shape);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial vertexColors roughness={0.48} />
      {children}
    </mesh>
  );
}

/** One side of the cut, showing the layers of rock. */
function Layers({ side }: { side: CutSide }) {
  const geometry = useGeometry(side);
  const picture = useMemo(() => {
    const texture = new DataTexture(side.pixels, LAYER_PICTURE, LAYER_PICTURE);
    texture.colorSpace = SRGBColorSpace;
    texture.magFilter = LinearFilter;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.generateMipmaps = true;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
    return texture;
  }, [side]);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial map={picture} side={DoubleSide} roughness={0.7} />
    </mesh>
  );
}

const FACING_OUT = TARGETS.map((middle) =>
  new Quaternion().setFromUnitVectors(
    new Vector3(0, 1, 0),
    new Vector3(...middle),
  ),
);
/** Rings of the target, from the middle out, as angles seen from the planet's core. */
const RINGS = [0, 0.1, 0.2, 0.29, 0.39, 0.46];

function LockheedMartin() {
  return (
    <Ground shape={useBodies().lockheed}>
      {FACING_OUT.map((turn, side) => (
        <group key={side} quaternion={turn}>
          {RINGS.slice(1).map((outer, i) => (
            <mesh key={outer}>
              <sphereGeometry
                args={[
                  0.603,
                  72,
                  6,
                  0,
                  Math.PI * 2,
                  RINGS[i],
                  outer - RINGS[i],
                ]}
              />
              <meshStandardMaterial
                color={i % 2 ? [0.95, 0.92, 0.95] : [0.86, 0.12, 0.1]}
                roughness={0.6}
              />
            </mesh>
          ))}
        </group>
      ))}
    </Ground>
  );
}

function Jet() {
  return (
    <group position={[0.02, 0.87, 0.1]} rotation={[0, 0, -0.16]} scale={1.15}>
      <group rotation={[0.1, 1.95, 0.35]}>
        <Ball r={1} scale={[0.05, 0.046, 0.29]} color="white" />
        <Ball
          r={1}
          scale={[0.026, 0.03, 0.075]}
          at={[0, 0.035, 0.08]}
          color="slate"
        />
        {/* Wings lie flat: their drawings are tipped over onto the ground plane. */}
        <group rotation={[Math.PI / 2, 0, 0]}>
          <Plate
            points={[
              [0, 0.13],
              [-0.225, -0.17],
              [0.225, -0.17],
            ]}
            thick={0.012}
            color="white"
          />
          <Plate
            points={[
              [0, -0.13],
              [-0.16, -0.29],
              [0.16, -0.29],
            ]}
            thick={0.011}
            color="red"
          />
        </group>
        {SIDES.map((x) => (
          <group key={x}>
            <Box
              size={[0.005, 0.06, 0.04]}
              at={[x * 0.045, 0.06, -0.2]}
              turn={[0, 0, x * -0.35]}
              color="red"
            />
            <Cylinder
              r={0.022}
              half={0.03}
              at={[x * 0.03, 0, -0.275]}
              turn={[Math.PI / 2, 0, 0]}
              color="slate"
            />
          </group>
        ))}
      </group>
    </group>
  );
}

function SchulichUav() {
  return (
    <Ground shape={useBodies().uav}>
      <group rotation={[0, 0, 0.62]}>
        <Bar from={[0, 0.58, 0]} to={[0, 0.8, 0]} r={0.012} color="white" />
        <group position={[0, 0.84, 0]} rotation={[0.5, 0, 0]}>
          <mesh position={[0, 0.09, 0]}>
            <sphereGeometry
              args={[
                0.12,
                40,
                16,
                0,
                Math.PI * 2,
                Math.PI * 0.6,
                Math.PI * 0.4,
              ]}
            />
            <meshStandardMaterial
              color={[0.95, 0.93, 0.97]}
              side={DoubleSide}
              roughness={0.55}
            />
          </mesh>
          <Bar from={[0, -0.02, 0]} to={[0, 0.08, 0]} r={0.005} color="white" />
          <Ball r={0.02} at={[0, 0.08, 0]} color="red" />
        </group>
      </group>
    </Ground>
  );
}

const HoverDrone = () => (
  <group position={[-0.02, 0.75, 0.08]} rotation={[0, -0.35, -0.1]} scale={1.5}>
    <Drone />
  </group>
);

function Seequent() {
  const { seequent, cut } = useBodies();
  return (
    <>
      <group rotation={[0, 0.3, 0]}>
        <Ground shape={seequent}>
          {cut.map((side, i) => (
            <Layers key={i} side={side} />
          ))}
        </Ground>
      </group>
      <group position={[-0.27, 0.62, -0.05]}>
        <Cylinder r={0.008} half={0.12} color="white" />
        <Box size={[0.055, 0.034, 0.005]} at={[0.06, 0.09, 0]} color="red" />
      </group>
    </>
  );
}

function Dealfinder() {
  return (
    <Ground shape={useBodies().dealfinder}>
      <group position={[0.02, 0.8, 0.05]} rotation={[0, -0.25, -0.38]}>
        <Plate
          points={[
            [-0.17, -0.24],
            [0.17, -0.24],
            [0.17, 0.113],
            [0.06, 0.235],
            [-0.06, 0.235],
            [-0.17, 0.113],
          ]}
          thick={0.06}
          hole={{ y: 0.16, r: 0.032 }}
          color="red"
        />
        {SIDES.map((z) => (
          <group key={z} scale={[1, 1, z]}>
            <Ring r={0.045} tube={0.009} at={[0, 0.16, 0.03]} color="yellow" />
            <Bar
              from={[z * -0.06, -0.11, 0.034]}
              to={[z * 0.06, 0.03, 0.034]}
              r={0.012}
              color="white"
            />
            <Ball r={0.028} at={[z * -0.055, 0.015, 0.032]} color="white" />
            <Ball r={0.028} at={[z * 0.055, -0.095, 0.032]} color="white" />
          </group>
        ))}
      </group>
    </Ground>
  );
}

export type Planet3D = {
  Body: ComponentType;
  /** Something that flies above the planet and does not turn with it. */
  Above?: ComponentType;
  /** Which way the axis leans, as rotations around x and z. */
  lean: Quaternion;
  /** Seconds for one full turn. */
  turn: number;
};

const lean = (x: number, z: number) =>
  new Quaternion().setFromEuler(new Euler(x, 0, z));

/** In the order of the page. */
export const planets3d: Planet3D[] = [
  { Body: LockheedMartin, Above: Jet, lean: lean(0.12, -0.3), turn: 44 },
  { Body: SchulichUav, Above: HoverDrone, lean: lean(0.2, 0.16), turn: 58 },
  { Body: Seequent, lean: lean(-0.08, 0.28), turn: 36 },
  { Body: Dealfinder, lean: lean(0.16, -0.14), turn: 50 },
];
