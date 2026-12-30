"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  Euler,
  Group,
  Matrix4,
  PerspectiveCamera,
  Quaternion,
  Ray,
  Vector3,
} from "three";
import Globe from "./Globe";
import { clamp, MAX_PITCH, type Controls } from "./controls";
import { landmarks } from "./landmarks";

/** Room kept free for the page header, in pixels. */
const HEADER_HEIGHT = 66;

type Props = {
  controlsRef: RefObject<Controls>;
  labelsRef: RefObject<Map<string, HTMLElement>>;
  stageRef: RefObject<HTMLElement | null>;
  open: string;
  still: boolean;
  running: boolean;
  onSelect: (slug: string) => void;
  onReady: () => void;
};

const FOV = 30;
const EYE = new Vector3(0, 2.1, 5.2);
const TARGET = new Vector3(0, 0.25, 0);
const VIEW_HEIGHT =
  2 * Math.tan((FOV / 360) * Math.PI) * EYE.distanceTo(TARGET);
/** How far the ground reaches from the middle of the planet, before scaling. */
const GROUND = 1.06;
const OPEN_DISTANCE = 3;
const OPEN_HALF_HEIGHT = Math.tan((FOV / 360) * Math.PI) * OPEN_DISTANCE;
const OPEN_SECONDS = 1.1;
const X = new Vector3(1, 0, 0);
const Y = new Vector3(0, 1, 0);

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const damp = (from: number, to: number, speed: number, delta: number) =>
  from + (to - from) * (1 - Math.exp(-speed * delta));
const turnBetween = (from: number, to: number) => {
  const turn = (to - from) % (Math.PI * 2);
  return turn > Math.PI
    ? turn - Math.PI * 2
    : turn < -Math.PI
      ? turn + Math.PI * 2
      : turn;
};

/** Where each landmark stands on the planet, as a position and a rotation. */
const homes = landmarks.map(({ tilt, around, spin, lift = 0 }) => {
  const rotation = new Quaternion()
    .setFromAxisAngle(Y, around)
    .multiply(new Quaternion().setFromAxisAngle(X, tilt))
    .multiply(new Quaternion().setFromAxisAngle(Y, spin));
  return {
    rotation,
    position: new Vector3(0, 1.045 + lift, 0).applyQuaternion(rotation),
  };
});

function Stars() {
  const geometry = useMemo(() => {
    const points = new Float32Array(130 * 3);
    for (let i = 0; i < 130; i++) {
      const at = (n: number) => (Math.sin(i * n) * 43758.5453) % 1;
      points.set([at(12.9) * 9, at(78.2) * 5.5, -6 + at(37.7) * 2], i * 3);
    }
    return new BufferGeometry().setAttribute(
      "position",
      new BufferAttribute(points, 3),
    );
  }, []);
  return (
    <points geometry={geometry} raycast={() => null}>
      <pointsMaterial
        color="#e9e3ff"
        size={2.2}
        sizeAttenuation={false}
        transparent
        opacity={0.75}
      />
    </points>
  );
}

function World({
  controlsRef,
  labelsRef,
  stageRef,
  open,
  still,
  onSelect,
  onReady,
}: Omit<Props, "running">) {
  const globe = useRef<Group>(null);
  const models = useRef<(Group | null)[]>([]);
  const progress = useRef(
    landmarks.map(({ slug }) => (slug === open ? 1 : 0) as number),
  );
  const grow = useRef(landmarks.map((): number => 1));
  const planetOpen = useRef<number>(open ? 1 : 0);
  const hint = useRef(landmarks[0].slug);
  const frames = useRef(0);
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const scratch = useMemo(
    () => ({
      matrix: new Matrix4(),
      tip: new Vector3(),
      from: new Vector3(),
      to: new Vector3(),
      scale: new Vector3(),
      toEye: new Vector3(),
      offset: new Vector3(),
      turnFrom: new Quaternion(),
      turnTo: new Quaternion(),
      tiltTurn: new Quaternion(),
      euler: new Euler(),
      ray: new Ray(),
    }),
    [],
  );

  /** Whether a point on the canvas, from -1 to 1 each way, is on the planet. */
  const isOnPlanet = (x: number, y: number) => {
    const planet = globe.current;
    if (!planet) return false;
    const { ray } = scratch;
    ray.origin.copy(camera.position);
    ray.direction.set(x, y, 0.5).unproject(camera).sub(ray.origin).normalize();
    return ray.distanceToPoint(planet.position) < GROUND * planet.scale.x;
  };

  useFrame(({ size, clock, pointer }, rawDelta) => {
    const planet = globe.current;
    const c = controlsRef.current;
    if (!planet) return;
    c.isOnPlanet = isOnPlanet;
    if (open) c.hovered = null;
    const delta = Math.min(rawDelta, 0.05);
    const time = clock.elapsedTime;
    const wide = size.width >= 768;
    const viewWidth = (VIEW_HEIGHT * size.width) / size.height;
    const s = scratch;

    // Turn the planet: towards a focused landmark, with the last flick, or slowly by itself.
    const focus = c.turnTo && landmarks.find(({ slug }) => slug === c.turnTo);
    if (focus) {
      c.yawSpeed = c.pitchSpeed = 0;
      const speed = still ? 60 : 5;
      c.yaw +=
        turnBetween(c.yaw, -focus.around) * (1 - Math.exp(-speed * delta));
      c.pitch = damp(
        c.pitch,
        clamp(1 - focus.tilt, -MAX_PITCH, MAX_PITCH),
        speed,
        delta,
      );
    } else if (!c.dragging) {
      c.yaw += c.yawSpeed * delta;
      c.pitch = clamp(c.pitch + c.pitchSpeed * delta, -MAX_PITCH, MAX_PITCH);
      c.yawSpeed *= Math.exp(-1.6 * delta);
      c.pitchSpeed *= Math.exp(-3 * delta);
      if (!still && !open && !c.hovered && performance.now() > c.restUntil)
        c.yaw += 0.07 * delta;
    }
    c.zoom = damp(c.zoom, c.zoomTarget, still ? 60 : 7, delta);

    // Place the planet: beside the name, or low in the frame behind an opened project.
    const step = still ? 1 : delta / OPEN_SECONDS;
    planetOpen.current = clamp(
      planetOpen.current + (open ? step : -step),
      0,
      1,
    );
    const away = ease(planetOpen.current);
    const fit = Math.min(1, viewWidth / (wide ? 4.7 : 2.75));
    const mix = (home: number, opened: number) => home + (opened - home) * away;
    planet.position.set(
      wide ? mix(0.19, -0.3) * viewWidth : 0,
      wide ? mix(-0.06, -2.25) : mix(-0.12, 0.02),
      0,
    );
    planet.scale.setScalar(fit * mix(c.zoom, wide ? 1.35 : 1));
    planet.quaternion
      .setFromAxisAngle(X, c.pitch)
      .multiply(s.tiltTurn.setFromAxisAngle(Y, c.yaw));
    planet.updateMatrixWorld();

    let best = -Infinity;
    let bestSlug = hint.current;
    landmarks.forEach((landmark, i) => {
      const model = models.current[i];
      if (!model) return;
      const { slug, middle, big, pose, lift } = landmark;
      const isOpen = slug === open;
      progress.current[i] = clamp(
        progress.current[i] + (isOpen ? step : -step),
        0,
        1,
      );
      const t = ease(progress.current[i]);
      const hovered = c.hovered === slug && !open;
      grow.current[i] = damp(grow.current[i], hovered ? 1.22 : 1, 12, delta);

      // At home on the planet. Flying things bob a little.
      s.offset.copy(homes[i].position);
      if (lift && !still)
        s.offset.multiplyScalar(1 + Math.sin(time * 1.7 + i) * 0.012);
      s.from.copy(s.offset).applyMatrix4(planet.matrixWorld);
      s.turnFrom.copy(planet.quaternion).multiply(homes[i].rotation);
      const homeSize = planet.scale.x * grow.current[i];

      // Opened, close to the camera.
      const aspect = size.width / size.height;
      const bigSize = big * (wide ? 0.61 * Math.min(1, aspect / 1.6) : 0.5);
      const sway = still ? 0 : Math.sin(time * 0.55) * 0.35;
      s.turnTo
        .copy(camera.quaternion)
        .multiply(
          s.tiltTurn.setFromEuler(
            s.euler.set(pose[0], pose[1] + sway, pose[2]),
          ),
        );
      s.to.set(
        wide ? -0.6 * OPEN_HALF_HEIGHT * aspect : 0,
        (wide ? -0.2 : 0.5) * OPEN_HALF_HEIGHT +
          (still ? 0 : Math.sin(time * 1.3) * 0.012),
        -OPEN_DISTANCE,
      );
      s.to.add(s.offset.set(0, -middle * bigSize, 0).applyEuler(s.euler));
      camera.localToWorld(s.to);

      model.position.lerpVectors(s.from, s.to, t);
      model.quaternion.slerpQuaternions(s.turnFrom, s.turnTo, t);
      model.scale.setScalar(homeSize + (bigSize - homeSize) * t);

      // Name tag above the landmark.
      const label = labelsRef.current.get(slug);
      s.toEye.copy(EYE).sub(s.from).normalize();
      s.tip.copy(s.from).sub(planet.position).normalize();
      const facing = s.tip.dot(s.toEye);
      if (label) {
        s.tip
          .set(0, middle, 0)
          .applyQuaternion(model.quaternion)
          .multiplyScalar(homeSize)
          .add(s.from)
          .project(camera);
        const above = (homeSize * 0.24 * size.height) / VIEW_HEIGHT;
        const half = label.offsetWidth / 2 + 8;
        const target = ((s.tip.x + 1) / 2) * size.width;
        const x = clamp(target, half, size.width - half);
        const y = clamp(
          ((1 - s.tip.y) / 2) * size.height - above,
          label.offsetHeight + HEADER_HEIGHT,
          size.height - 20,
        );
        label.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
        const named = c.turnTo ?? c.hovered ?? hint.current;
        const shown =
          !open &&
          named === slug &&
          (facing > (hovered ? -0.35 : 0.1) || c.turnTo === slug);
        // The pointer keeps aiming at the landmark when the edge holds the card back.
        const reach = half - 34;
        label.style.setProperty(
          "--aim",
          `${clamp(target - x, -reach, reach)}px`,
        );
        label.dataset.shown = String(shown);
        label.style.pointerEvents = shown ? "auto" : "none";
      }
      const score = facing + (slug === hint.current ? 0.12 : 0);
      if (score > best) {
        best = score;
        bestSlug = slug;
      }
    });
    if (!c.dragging) hint.current = bestSlug;
    if (stageRef.current)
      stageRef.current.style.cursor = open
        ? ""
        : c.hovered
          ? "pointer"
          : c.dragging
            ? "grabbing"
            : isOnPlanet(pointer.x, pointer.y)
              ? "grab"
              : "";
    if (++frames.current === 3) onReady();
  });

  return (
    <>
      <group ref={globe}>
        <Globe />
      </group>
      {landmarks.map(({ slug, Model, middle }, i) => (
        <group key={slug} ref={(node) => void (models.current[i] = node)}>
          <Model />
          <mesh
            position={[0, middle, 0]}
            onClick={(event) => {
              event.stopPropagation();
              if (event.delta < 6 && !open) onSelect(slug);
            }}
            onPointerOver={(event) => {
              event.stopPropagation();
              if (event.pointerType !== "touch")
                controlsRef.current.hovered = slug;
            }}
            onPointerOut={() => {
              if (controlsRef.current.hovered === slug)
                controlsRef.current.hovered = null;
            }}
          >
            <sphereGeometry args={[Math.max(0.17, middle), 12, 10]} />
            <meshBasicMaterial
              transparent
              opacity={0}
              depthWrite={false}
              colorWrite={false}
            />
          </mesh>
        </group>
      ))}
    </>
  );
}

export default function Scene({ running, ...world }: Props) {
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 2]}
      frameloop={running ? "always" : "never"}
      camera={{ position: EYE.toArray(), fov: FOV, near: 0.5, far: 30 }}
      onCreated={({ camera }) => camera.lookAt(TARGET)}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <hemisphereLight args={["#a9b6ff", "#6a2f68", 1.9]} />
      <directionalLight
        castShadow
        color="#ffd9ab"
        intensity={4.4}
        position={[4.8, 3.3, 3.6]}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-2.4}
        shadow-camera-right={2.4}
        shadow-camera-top={2.4}
        shadow-camera-bottom={-2.4}
        shadow-camera-far={14}
        shadow-normalBias={0.012}
        shadow-bias={-0.0004}
      />
      <directionalLight
        color="#4f8dff"
        intensity={2.6}
        position={[-4, 2, -4]}
      />
      <directionalLight
        color="#b04fd0"
        intensity={0.35}
        position={[-4, -1, 2]}
      />
      <Stars />
      <World {...world} />
    </Canvas>
  );
}
