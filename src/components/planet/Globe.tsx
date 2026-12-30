"use client";

import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  Color,
  Group,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
} from "three";
import { noise } from "@/lib/noise";
import { Cylinder } from "./shapes";

const SEA = 1.012;

/** How far the ground rises at a point on the unit sphere. */
function ground(x: number, y: number, z: number) {
  const n =
    noise(x * 1.7 + 3.1, y * 1.7 + 3.1, z * 1.7 + 3.1) * 0.65 +
    noise(x * 3.9 + 7, y * 3.9 + 7, z * 3.9 + 7) * 0.25 +
    noise(x * 9, y * 9, z * 9) * 0.1;
  const shore = Math.min(1, Math.max(0, (n - 0.44) / 0.08));
  return shore * shore * (3 - 2 * shore) * 0.05 + Math.max(n - 0.52, 0) * 0.18;
}

function useLand() {
  return useMemo(() => {
    const land = new SphereGeometry(1, 220, 140);
    const points = land.attributes.position;
    const colors = new Float32Array(points.count * 3);
    const [low, high, mixed] = [
      new Color(0.1, 0.42, 0.2),
      new Color(0.36, 0.62, 0.2),
      new Color(),
    ];
    const p = new Vector3();
    for (let i = 0; i < points.count; i++) {
      p.fromBufferAttribute(points, i).normalize();
      mixed
        .lerpColors(low, high, noise(p.x * 7, p.y * 7, p.z * 7))
        .toArray(colors, i * 3);
      p.multiplyScalar(1 + ground(p.x, p.y, p.z));
      points.setXYZ(i, p.x, p.y, p.z);
    }
    land.setAttribute("color", new BufferAttribute(colors, 3));
    land.computeVertexNormals();
    return land;
  }, []);
}

/** Tree that wobbles when it is clicked. */
function Tree({ index }: { index: number }) {
  const tree = useRef<Group>(null);
  const push = useRef(0);
  const size = 0.7 + 0.5 * ((index * 0.37) % 1);
  useFrame((_, delta) => {
    if (!tree.current || push.current < 0.002) return;
    push.current *= Math.exp(-3 * delta);
    tree.current.rotation.z = Math.sin(push.current * 22) * push.current * 0.7;
  });
  return (
    <group rotation={[0, index * 2.4 + 0.8, 0]}>
      <group rotation={[0.3 + 1.5 * ((index * 0.618) % 1), 0, 0]}>
        <group
          ref={tree}
          position={[0, 1.045, 0]}
          onClick={(event: ThreeEvent<MouseEvent>) => {
            event.stopPropagation();
            if (event.delta < 6) push.current = 1;
          }}
        >
          <Cylinder r={0.011} half={0.05} at={[0, 0.02, 0]} color="wood" />
          <Cylinder
            r={0.063}
            top={0}
            half={(0.23 * size - 0.045) / 2}
            at={[0, (0.23 * size + 0.045) / 2, 0]}
            color={index % 3 === 0 ? "coral" : "pine"}
          />
        </group>
      </group>
    </group>
  );
}

/** Picked to keep clear of the landmarks. */
const TREES = [1, 2, 18, 19, 37, 46];

/** Soft blue air around the planet. */
function useAir() {
  return useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        premultipliedAlpha: true,
        depthWrite: false,
        side: BackSide,
        blending: AdditiveBlending,
        vertexShader: `
          varying vec3 vNormal; varying vec3 vView;
          void main() {
            vec4 p = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal); vView = normalize(-p.xyz);
            gl_Position = projectionMatrix * p;
          }`,
        fragmentShader: `
          varying vec3 vNormal; varying vec3 vView;
          void main() {
            float edge = clamp(-dot(vNormal, vView), 0.0, 1.0);
            gl_FragColor = vec4(vec3(0.12, 0.4, 0.95) * pow(edge, 3.0) * 1.2, 0.0);
          }`,
      }),
    [],
  );
}

const block = (event: ThreeEvent<PointerEvent | MouseEvent>) =>
  event.stopPropagation();

export default function Globe() {
  const land = useLand();
  const air = useAir();
  return (
    <>
      <mesh
        receiveShadow
        onClick={block}
        onPointerOver={block}
        onPointerMove={block}
      >
        <sphereGeometry args={[SEA, 96, 64]} />
        <meshStandardMaterial color={[0.02, 0.36, 0.68]} roughness={0.38} />
      </mesh>
      <mesh receiveShadow castShadow geometry={land}>
        <meshStandardMaterial vertexColors roughness={0.85} />
      </mesh>
      {TREES.map((index) => (
        <Tree key={index} index={index} />
      ))}
      <mesh material={air} raycast={() => null}>
        <sphereGeometry args={[1.28, 48, 32]} />
      </mesh>
    </>
  );
}
