"use client";

import dynamic from "next/dynamic";
import { getImageProps } from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Safe, useCanDraw3D } from "@/components/Live3D";
import Loader from "@/components/Loader";
import ProjectPanel from "@/components/ProjectPanel";
import TypedWords from "@/components/TypedWords";
import { findProject, projects } from "@/content/projects";
import { useHash } from "@/lib/useHash";
import { useReducedMotion } from "@/lib/useMediaQuery";
import { clamp, clampZoom, MAX_PITCH, newControls } from "./controls";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

/** Picture of the planet, shown while the live one loads or if it cannot run. */
function StillPlanet({ hidden }: { hidden: boolean }) {
  const alt = "";
  const { props: desktop } = getImageProps({
    alt,
    src: "/planet/wide.webp",
    width: 2000,
    height: 1250,
    sizes: "100vw",
  });
  const { props: phone } = getImageProps({
    alt,
    src: "/planet/tall.webp",
    width: 780,
    height: 1000,
    sizes: "100vw",
  });
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={phone.srcSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img
        {...desktop}
        loading="eager"
        fetchPriority="high"
        draggable={false}
        className={`absolute inset-x-0 top-[24%] h-[60%] w-full object-cover transition-opacity duration-500 [mask-image:linear-gradient(#0000,#000_12%,#000_80%,#0000)] md:top-0 md:h-full md:[mask-image:linear-gradient(#000_86%,#0000)] ${hidden ? "opacity-0" : ""}`}
      />
    </picture>
  );
}

const round =
  "size-12 cursor-pointer rounded-full border-2 border-cloud bg-space/80 text-2xl leading-none font-semibold hover:bg-dusk";

export default function PlanetSection() {
  const hash = useHash();
  const open = findProject(hash);
  const still = useReducedMotion();
  const supported = useCanDraw3D();
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [running, setRunning] = useState(true);
  const live = supported && !failed;

  const stageRef = useRef<HTMLDivElement>(null);
  const holderRef = useRef<HTMLElement>(null);
  const labelsRef = useRef(new Map<string, HTMLElement>());
  const controlsRef = useRef(newControls());

  const select = useCallback((slug: string) => {
    window.location.hash = slug;
  }, []);
  const markReady = useCallback(() => setReady(true), []);
  const rest = () => {
    controlsRef.current.restUntil = performance.now() + 6000;
  };

  // Draw only while the planet is on screen.
  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;
    const watcher = new IntersectionObserver(([entry]) =>
      setRunning(entry.isIntersecting),
    );
    watcher.observe(holder);
    return () => watcher.disconnect();
  }, []);

  // An opened project covers the page: hold the page still and let Escape close it.
  const isOpen = Boolean(open);
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      // An enlarged picture closes first.
      if (event.key === "Escape" && !document.querySelector("dialog[open]"))
        window.location.hash = "planet";
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  /** Whether the pointer is on the planet or one of its landmarks, not the sky around it. */
  const isOnPlanet = useCallback(
    (event: { clientX: number; clientY: number }) => {
      const c = controlsRef.current;
      const box = stageRef.current?.getBoundingClientRect();
      if (!box) return false;
      const x = ((event.clientX - box.left) / box.width) * 2 - 1;
      const y = 1 - ((event.clientY - box.top) / box.height) * 2;
      return c.hovered !== null || c.isOnPlanet(x, y);
    },
    [],
  );

  // Trackpad pinch arrives as a wheel event with ctrlKey. Plain scrolling still scrolls the page.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey || !isOnPlanet(event)) return;
      event.preventDefault();
      const c = controlsRef.current;
      c.zoomTarget = clampZoom(c.zoomTarget * Math.exp(-event.deltaY * 0.01));
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [isOnPlanet]);

  const fingers = useRef(new Map<number, { x: number; y: number }>());
  const startDrag = (event: ReactPointerEvent) => {
    if (isOpen || !live || event.button !== 0) return;
    const c = controlsRef.current;
    const held = fingers.current;
    if (!held.size && !isOnPlanet(event)) return;
    held.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (held.size > 1) return;
    c.dragging = true;
    c.turnTo = null;
    c.yawSpeed = c.pitchSpeed = 0;
    let last = performance.now();

    const move = (e: PointerEvent) => {
      const before = held.get(e.pointerId);
      if (!before) return;
      const spread = () => {
        const [a, b] = [...held.values()];
        return b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
      };
      const wasApart = spread();
      held.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (held.size > 1) {
        if (wasApart)
          c.zoomTarget = clampZoom((c.zoomTarget * spread()) / wasApart);
        return;
      }
      const now = performance.now();
      const seconds = Math.max((now - last) / 1000, 1 / 120);
      last = now;
      const yaw = (e.clientX - before.x) * 0.006;
      const pitch = (e.clientY - before.y) * 0.005;
      c.yaw += yaw;
      c.pitch = clamp(c.pitch + pitch, -MAX_PITCH, MAX_PITCH);
      c.yawSpeed = clamp(c.yawSpeed * 0.5 + (yaw / seconds) * 0.5, -9, 9);
      c.pitchSpeed = clamp(c.pitchSpeed * 0.5 + (pitch / seconds) * 0.5, -4, 4);
    };
    const end = (e: PointerEvent) => {
      held.delete(e.pointerId);
      if (held.size) return;
      c.dragging = false;
      if (still || performance.now() - last > 80) c.yawSpeed = c.pitchSpeed = 0;
      rest();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  };

  const spin = () => {
    const c = controlsRef.current;
    c.turnTo = null;
    if (still) c.yaw += Math.PI / 3;
    else c.yawSpeed = 9;
    rest();
  };
  const zoom = (by: number) => {
    const c = controlsRef.current;
    c.zoomTarget = clampZoom(c.zoomTarget * by);
    rest();
  };

  return (
    <section
      id="planet"
      ref={holderRef}
      aria-label="Projects"
      className="relative h-svh min-h-[620px]"
    >
      <div
        className={`overflow-hidden ${isOpen ? "fixed inset-0 z-50 bg-[linear-gradient(color-mix(in_oklab,var(--deep),#0b0a24_55%),var(--deep)_60%,#0b0a24)]" : "absolute inset-0"}`}
        style={
          open &&
          ({
            "--deep": open.theme.deep,
            "--accent": open.theme.accent,
          } as CSSProperties)
        }
      >
        {!isOpen && (
          <div className="absolute inset-0 -z-20 bg-[linear-gradient(#170f38,#43185c_55%,#241046_82%,#0b0a24)]" />
        )}
        <div
          ref={stageRef}
          onPointerDown={startDrag}
          className="absolute inset-0 touch-pan-y select-none"
        >
          {!isOpen && <StillPlanet hidden={live && ready} />}
          {live && (
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${ready ? "" : "opacity-0"}`}
            >
              <Safe onFail={() => setFailed(true)}>
                <Scene
                  controlsRef={controlsRef}
                  labelsRef={labelsRef}
                  stageRef={stageRef}
                  open={open?.slug ?? ""}
                  still={still}
                  running={running}
                  onSelect={select}
                  onReady={markReady}
                />
              </Safe>
            </div>
          )}
        </div>
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-space ${isOpen ? "opacity-0" : ""}`}
        />

        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${isOpen ? "invisible opacity-0" : ""}`}
        >
          <div className="absolute top-[72px] left-5 md:top-[21%] md:left-11">
            <p className="text-lg md:text-[22px]">Hi, I am...</p>
            <h1 className="mt-1 text-[16.5vw] leading-none font-bold tracking-[-0.035em] md:text-[min(10vw,19svh)]">
              <span className="block">Dominic</span>
              <span className="block">Gartner</span>
            </h1>
            <TypedWords />
            <p className="mt-4 hidden max-w-[19em] text-xl leading-normal lg:block">
              A collection of projects I have completed or am currently working
              on. Spin the planet and pick one.
            </p>
          </div>

          <ul aria-label="Projects">
            {projects.map(({ slug, name, technologies, theme }) => (
              <li key={slug}>
                <a
                  href={`#${slug}`}
                  ref={(node) => {
                    if (node) labelsRef.current.set(slug, node);
                    else labelsRef.current.delete(slug);
                  }}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible"))
                      controlsRef.current.turnTo = slug;
                  }}
                  onBlur={() => {
                    controlsRef.current.turnTo = null;
                    rest();
                  }}
                  style={
                    {
                      "--deep": theme.deep,
                      "--accent": theme.accent,
                    } as CSSProperties
                  }
                  className="planet-label"
                >
                  <span className="planet-label-card">
                    <span className="block text-xl leading-tight font-bold tracking-[-0.015em] text-balance md:text-2xl">
                      {name}
                    </span>
                    <span className="mt-1 block text-[15px] leading-snug font-medium md:text-base">
                      {technologies.slice(0, 3).join(", ")}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="pointer-events-auto absolute inset-x-5 bottom-6 flex items-center gap-3 md:inset-x-11 md:bottom-10">
            {live && (
              <button
                type="button"
                onClick={spin}
                className="button-main flex-1 px-3! whitespace-nowrap md:flex-none md:px-6!"
              >
                Spin the planet
              </button>
            )}
            <a
              href={`#${projects[0].slug}`}
              className="button-line flex-1 px-3! whitespace-nowrap md:flex-none md:px-6!"
            >
              Tour all {projects.length} projects
            </a>
            {live && (
              <div className="absolute right-0 bottom-[72px] flex gap-2 md:bottom-0 md:flex-col">
                <button
                  type="button"
                  aria-label="Zoom in"
                  onClick={() => zoom(1.25)}
                  className={round}
                >
                  +
                </button>
                <button
                  type="button"
                  aria-label="Zoom out"
                  onClick={() => zoom(0.8)}
                  className={round}
                >
                  −
                </button>
              </div>
            )}
          </div>
        </div>

        {open && <ProjectPanel key={open.slug} project={open} live={live} />}
      </div>

      {/* Off screen, the planet does not draw, so there is nothing to wait for. */}
      <Loader
        ready={!live || ready || !running}
        landing={running && !isOpen}
      />
    </section>
  );
}
