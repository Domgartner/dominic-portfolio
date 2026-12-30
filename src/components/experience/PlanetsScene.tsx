"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import {
  NeutralToneMapping,
  PerspectiveCamera,
  Vector2,
  type Group,
  type WebGLRenderer,
} from "three";
import type { Bodies } from "./bodies";
import { BodiesContext, planets3d } from "./planets3d";

type Props = {
  /** The still picture of each planet. A live planet is drawn in exactly its place. */
  picturesRef: RefObject<(HTMLImageElement | null)[]>;
  /** Planets drawn at full brightness. */
  brightRef: RefObject<number[]>;
  bodies: Bodies;
  running: boolean;
  onReady: () => void;
};

/** Size of the still pictures, and the lens that they were made with. */
const PICTURE = { width: 860, height: 1152 };
const LENS = 2580;
const SHIFT = 59;
/** Room around each picture, as a share of its width, so that nothing is cut off as it turns. */
const ROOM = 0.14;
/** Light left on a planet that is not in focus. It matches `brightness(0.68)` on the pictures. */
const DIM = 0.68 ** 2.2;

const makeCamera = () => {
  const { width, height } = PICTURE;
  const room = width * ROOM;
  const camera = new PerspectiveCamera(
    (Math.atan(height / 2 / LENS) * 360) / Math.PI,
    width / height,
    1,
    8,
  );
  camera.position.set(0, 0.75, 4);
  camera.lookAt(0, 0.12, 0);
  camera.setViewOffset(
    width,
    height,
    -room,
    SHIFT - room,
    width + room * 2,
    height + room * 2,
  );
  camera.updateMatrixWorld();
  return camera;
};

/** Seconds that the planets take to get up to speed. */
const EASE_IN = 2.5;

function Planets({
  picturesRef,
  brightRef,
  onReady,
}: Omit<Props, "running" | "bodies">) {
  const { gl, scene } = useThree();
  const camera = useMemo(() => makeCamera(), []);
  const homes = useRef<(Group | null)[]>([]);
  const spins = useRef<(Group | null)[]>([]);
  const above = useRef<(Group | null)[]>([]);
  const glow = useRef<number[]>(planets3d.map(() => DIM));
  const size = useMemo(() => new Vector2(), []);
  /** Planets drawn so far while warming up. Below 0 until the graphics card is prepared. */
  const warm = useRef(-1);
  const startedAt = useRef(0);

  // Prepares the graphics card in the background, so that the first frames are not slow.
  useEffect(() => {
    let left = false;
    gl.compileAsync(scene, camera).then(() => {
      if (!left) warm.current = 0;
    });
    return () => {
      left = true;
    };
  }, [gl, scene, camera]);

  // A priority above 0 hands the drawing over to this function.
  useFrame((_, delta) => {
    if (warm.current < 0) return;
    const warming = warm.current < planets3d.length;
    const now = performance.now() / 1000;
    if (warming) startedAt.current = now;
    // Follows the clock, also while nothing is drawn, so the planets are always found turning.
    const t = now - startedAt.current;
    const age = t - EASE_IN * (1 - Math.exp(-t / EASE_IN));
    const step = Math.min(delta, 0.05);
    const stage = gl.domElement.getBoundingClientRect();
    gl.getSize(size);
    clear(gl, size);
    gl.setScissorTest(true);
    planets3d.forEach(({ turn }, i) => {
      // One planet a frame at first, to spread out the work of sending them to the graphics card.
      if (warming && i !== warm.current) return;
      const spin = spins.current[i];
      const flyer = above.current[i];
      if (spin) spin.rotation.y = (age / turn) * Math.PI * 2;
      if (flyer) flyer.position.y = Math.sin(age * 1.4) * 0.014;

      const picture = picturesRef.current[i];
      if (!picture) return;
      const box = picture.getBoundingClientRect();
      const bright =
        brightRef.current.includes(i) || picture.closest("button:hover");
      const goal = bright ? 1 : DIM;
      glow.current[i] = warming
        ? goal
        : glow.current[i] +
          (goal - glow.current[i]) * (1 - Math.exp(-9 * step));
      gl.toneMappingExposure = glow.current[i];
      homes.current.forEach((home, k) => {
        if (home) home.visible = k === i;
      });

      const room = box.width * ROOM;
      const area = [
        box.left - stage.left - room,
        size.y - (box.bottom - stage.top) - room,
        box.width + room * 2,
        box.height + room * 2,
      ] as const;
      gl.setViewport(...area);
      gl.setScissor(...area);
      gl.clearDepth();
      gl.render(scene, camera);
    });
    // The planets are shown one frame after the last one is ready, still in the pose of their pictures.
    if (warming) warm.current += 1;
    else if (warm.current === planets3d.length) {
      warm.current += 1;
      onReady();
    }
  }, 1);

  return (
    <>
      <hemisphereLight args={["#a9b6ff", "#6a2f68", 1.7]} />
      <directionalLight
        color="#ffe3c2"
        intensity={4.8}
        position={[3.2, 2.2, 2.4]}
      />
      <directionalLight
        color="#4f8dff"
        intensity={1.5}
        position={[-3, -1.6, -2]}
      />
      {planets3d.map(({ Body, Above, lean }, i) => (
        <group
          key={i}
          ref={(node) => void (homes.current[i] = node)}
          position={[0, -0.22, 0]}
        >
          {/* Turns around a leaning axis, and starts just as the still picture shows it. */}
          <group quaternion={lean}>
            <group ref={(node) => void (spins.current[i] = node)}>
              <group quaternion={lean.clone().invert()}>
                <Body />
              </group>
            </group>
          </group>
          {Above && (
            <group ref={(node) => void (above.current[i] = node)}>
              <Above />
            </group>
          )}
        </group>
      ))}
    </>
  );
}

function clear(gl: WebGLRenderer, size: Vector2) {
  gl.autoClear = false;
  gl.setScissorTest(false);
  gl.setViewport(0, 0, size.x, size.y);
  gl.clear();
}

export default function PlanetsScene({ running, bodies, ...world }: Props) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={running ? "always" : "never"}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: NeutralToneMapping,
      }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <BodiesContext.Provider value={bodies}>
        <Planets {...world} />
      </BodiesContext.Provider>
    </Canvas>
  );
}
