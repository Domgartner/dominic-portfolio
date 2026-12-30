"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { Safe, useCanDraw3D } from "@/components/Live3D";
import { lockheedMartinRole, experience, resumeRole } from "@/content/site";
import { useReducedMotion } from "@/lib/useMediaQuery";
import type { Bodies } from "./bodies";
import { loadPlanets, whenQuiet } from "./loadPlanets";

// loadPlanets fetches this code early, so it is there by the time it is drawn.
const PlanetsScene = dynamic(() => import("./PlanetsScene"), { ssr: false });

const newestFirst = [...experience].reverse();
const at = (name: string) =>
  newestFirst.filter(({ institution }) => institution.startsWith(name));

/** Newest first. The page keeps this order, whichever planet is in focus. The list in planets3d.tsx matches it. */
const planets = [
  {
    name: lockheedMartinRole.institution,
    image: "/moons/lockheed-martin-3d.webp",
    roles: [lockheedMartinRole],
  },
  {
    name: "Schulich Unmanned Aerial Vehicles (SUAV)",
    image: "/moons/schulich-uav-3d.webp",
    roles: at("Schulich"),
  },
  {
    name: "Bentley Canada (Seequent)",
    image: "/moons/seequent-3d.webp",
    roles: at("Bentley"),
  },
  {
    name: resumeRole.institution,
    image: "/moons/dealfinder-3d.webp",
    roles: [resumeRole],
  },
];

/** Where the rocket stands on a planet's picture, as fractions of its box, and how far it leans. */
const PAD = { x: 0.85, y: 0.43, lean: 52 };
/** The rocket's width as a fraction of the planet's width. */
const ROCKET = 0.17;
const FLIGHT_MS = 700;

/** The flight from one planet to another: up off the first, over in an arc, and down onto the second. */
function flightPath(stage: DOMRect, from: DOMRect, to: DOMRect) {
  const pad = (box: DOMRect) => ({
    x: box.left - stage.left + box.width * PAD.x,
    y: box.top - stage.top + box.height * PAD.y,
  });
  const a = pad(from);
  const d = pad(to);
  const lean = (PAD.lean * Math.PI) / 180;
  const reach = Math.min(
    300,
    Math.max(90, Math.hypot(d.x - a.x, d.y - a.y) * 0.55),
  );
  // Leaves and lands along the direction in which it stands on each planet.
  const b = {
    x: a.x + Math.sin(lean) * reach,
    y: a.y - Math.cos(lean) * reach,
  };
  const c = {
    x: d.x + Math.sin(lean) * reach * 0.6,
    y: d.y - Math.cos(lean) * reach * 0.8,
  };
  const shrink = to.width / from.width;
  const steps = 40;
  let turn = PAD.lean;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const u = 1 - t;
    const mix = (k: "x" | "y") =>
      u ** 3 * a[k] +
      3 * u * u * t * b[k] +
      3 * u * t * t * c[k] +
      t ** 3 * d[k];
    const slope = (k: "x" | "y") =>
      u * u * (b[k] - a[k]) + 2 * u * t * (c[k] - b[k]) + t * t * (d[k] - c[k]);
    // Nose first on the way, then it turns over to land on its tail.
    const heading = (Math.atan2(slope("x"), -slope("y")) * 180) / Math.PI;
    const landing = Math.min(1, Math.max(0, (t - 0.6) / 0.32));
    const settle = landing * landing * (3 - 2 * landing);
    const aim = heading + (PAD.lean - heading) * settle;
    turn += ((((aim - turn) % 360) + 540) % 360) - 180;
    const size = 1 + (shrink - 1) * t;
    return {
      transform: `translate(${mix("x")}px, ${mix("y")}px) translate(-50%, -100%) rotate(${turn}deg) scale(${size})`,
    };
  });
}

function Rocket({ flame = false }: { flame?: boolean }) {
  return (
    <>
      {flame && (
        <span className="rocket-flame absolute top-[80%] left-[30%] h-[70%] w-[32%]" />
      )}
      <Image
        src="/moons/rocket.webp"
        alt=""
        width={280}
        height={400}
        sizes="80px"
        className="relative w-full"
      />
    </>
  );
}

export default function Experience() {
  const still = useReducedMotion();
  const [focus, setFocus] = useState(0);
  const [target, setTarget] = useState<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const flying = useRef<HTMLDivElement>(null);
  const pictures = useRef<(HTMLImageElement | null)[]>([]);

  // The still pictures stay if a visitor prefers less motion or the live planets cannot run.
  const supported = useCanDraw3D();
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [bodies, setBodies] = useState<Bodies | null>(null);
  const [running, setRunning] = useState(false);
  const wanted = supported && !failed && !still;
  const live = wanted && bodies !== null;
  const drawn = live && ready;
  const markReady = useCallback(() => setReady(true), []);
  const bright = useRef([0]);
  useEffect(() => {
    bright.current = target === null ? [focus] : [focus, target];
  }, [focus, target]);

  // Get the live planets ready soon after the page has loaded, long before anyone scrolls to them.
  useEffect(() => {
    if (!wanted || bodies) return;
    let left = false;
    const cancel = whenQuiet(() => {
      loadPlanets()
        .then((made) => !left && setBodies(made))
        .catch(() => !left && setFailed(true));
    });
    return () => {
      left = true;
      cancel();
    };
  }, [wanted, bodies]);

  // Once they are ready, draw them only while they are on screen or about to be.
  useEffect(() => {
    const holder = stage.current;
    if (!holder) return;
    const watcher = new IntersectionObserver(
      ([entry]) => setRunning(entry.isIntersecting),
      { rootMargin: "150px" },
    );
    watcher.observe(holder);
    return () => watcher.disconnect();
  }, []);

  const visit = async (planet: number) => {
    if (planet === focus || target !== null) return;
    const from = pictures.current[focus]?.getBoundingClientRect();
    const to = pictures.current[planet]?.getBoundingClientRect();
    const ship = flying.current;
    if (!still && stage.current && ship && from && to) {
      setTarget(planet);
      ship.style.width = `${from.width * ROCKET}px`;
      await ship
        .animate(flightPath(stage.current.getBoundingClientRect(), from, to), {
          duration: FLIGHT_MS,
          easing: "cubic-bezier(0.5, 0, 0.35, 1)",
          fill: "forwards",
        })
        .finished.catch(() => {});
      setTarget(null);
    }
    setFocus(planet);
  };

  return (
    <div className="relative overflow-x-clip">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(#0b0a24,#2a1155_35%,#0b0a24)]" />
      <section id="experience" className="section">
        <h2 className="section-title">Professional Experience</h2>

        <div className="@container">
          <div ref={stage} className="planet-stage relative">
            <svg
              viewBox="0 0 100 40"
              preserveAspectRatio="none"
              aria-hidden
              className="absolute inset-0 hidden size-full overflow-visible lg:block"
            >
              <path
                d="M-8 23C25 23 65 17 108 13"
                fill="none"
                stroke="#ffffff55"
                strokeWidth="2"
                strokeDasharray="3 11"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {live && (
              <div
                className={`pointer-events-none absolute -inset-x-5 -top-12 -bottom-4 md:-inset-x-11 ${drawn ? "" : "opacity-0"}`}
              >
                <Safe onFail={() => setFailed(true)}>
                  <PlanetsScene
                    bodies={bodies}
                    picturesRef={pictures}
                    brightRef={bright}
                    running={running || !ready}
                    onReady={markReady}
                  />
                </Safe>
              </div>
            )}
            <ul>
              {planets.map(({ name, image }, i) => (
                <li
                  key={name}
                  data-focus={i === focus}
                  className="planet-place"
                  style={
                    {
                      "--index": i,
                      "--pushed": i > focus ? 1 : 0,
                    } as CSSProperties
                  }
                >
                  <button
                    type="button"
                    aria-pressed={i === focus}
                    onClick={() => visit(i)}
                    className="group block w-full cursor-pointer text-left aria-pressed:cursor-default"
                  >
                    <span className="relative block">
                      <Image
                        ref={(node) => void (pictures.current[i] = node)}
                        src={image}
                        alt=""
                        width={860}
                        height={1152}
                        sizes="(max-width: 1023px) 36vw, 400px"
                        className={`w-full transition-[filter] duration-300 ${drawn ? "opacity-0" : ""} ${i === focus || i === target ? "" : "brightness-[0.68] group-hover:brightness-100"}`}
                      />
                      {i === focus && target === null && (
                        <span
                          className="absolute block"
                          style={{
                            width: `${ROCKET * 100}%`,
                            left: `${PAD.x * 100}%`,
                            top: `${PAD.y * 100}%`,
                            transformOrigin: "50% 100%",
                            transform: `translate(-50%, -100%) rotate(${PAD.lean}deg)`,
                          }}
                        >
                          <Rocket />
                        </span>
                      )}
                    </span>
                    <span
                      className={`mt-2 block text-[13px] leading-tight font-bold sm:text-base tracking-tight underline-offset-4 transition-opacity duration-300 group-hover:underline lg:text-[clamp(16px,1.4vw,20px)] ${i === focus ? "opacity-0" : ""} ${i === target ? "text-leaf" : ""}`}
                    >
                      {name}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <div
              ref={flying}
              aria-hidden
              className={`pointer-events-none absolute top-0 left-0 z-10 origin-bottom ${target === null ? "invisible" : ""}`}
            >
              <Rocket flame />
            </div>
          </div>
        </div>

        {/* On wide screens every write-up shares one spot, so the page keeps its height. */}
        <div aria-live="polite" className="grid">
          {planets.map(({ name, roles }, i) => (
            <article
              key={name}
              className={`transition-opacity duration-200 lg:col-start-1 lg:row-start-1 ${i === focus ? "" : "hidden opacity-0 lg:invisible lg:block"}`}
            >
              <h3 className="text-[32px] leading-[1.05] font-bold tracking-[-0.03em] text-balance lg:text-[44px]">
                {name}
              </h3>
              <ul
                className={`mt-5 grid gap-x-10 gap-y-7 border-t border-white/20 pt-6 ${roles.length > 1 ? "lg:grid-cols-3" : ""}`}
              >
                {roles.map(({ role, dates, details }) => (
                  <li
                    key={role}
                    className={
                      roles.length > 1
                        ? ""
                        : "grid gap-x-10 gap-y-3 lg:grid-cols-[1fr_2fr]"
                    }
                  >
                    <div>
                      <h4 className="text-2xl leading-tight font-bold tracking-tight">
                        {role}
                      </h4>
                      <p className="mt-1 text-leaf">{dates}</p>
                    </div>
                    <p
                      className={`whitespace-pre-line ${roles.length > 1 ? "mt-3 text-[17px]" : ""}`}
                    >
                      {details}
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
