"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/lib/useMediaQuery";

/** Shortest and longest quiet time between two shooting stars, in seconds. */
const QUIET = [12, 25];
const between = (low: number, high: number) =>
  low + Math.random() * (high - low);

/** Stars that twinkle briefly, then stay dark: [left %, top %, size px, cycle s, delay s]. */
const TWINKLES = [
  [6, 14, 16, 11, 2],
  [17, 71, 12, 14, 8],
  [29, 33, 13, 17, 12],
  [38, 88, 17, 13, 5],
  [47, 9, 12, 16, 10],
  [55, 56, 14, 19, 3],
  [66, 24, 18, 12, 7],
  [74, 80, 13, 15, 1],
  [85, 42, 15, 18, 14],
  [94, 12, 13, 13, 9],
  [92, 69, 17, 17, 4],
  [3, 46, 13, 15, 6],
];

type Flight = { id: number; style: CSSProperties };

function plan(id: number): Flight {
  const leftwards = Math.random() < 0.5;
  const slope = between(18, 38);
  return {
    id,
    style: {
      left: `${leftwards ? between(45, 95) : between(5, 55)}%`,
      top: `${between(4, 40)}%`,
      rotate: `${leftwards ? 180 - slope : slope}deg`,
      "--far": `${between(34, 52)}vmax`,
    } as CSSProperties,
  };
}

/** The sky behind the page: stars that twinkle now and then, and an occasional shooting star. */
export default function NightSky() {
  const still = useReducedMotion();
  const [flight, setFlight] = useState<Flight | null>(null);
  const flights = flight?.id ?? 0;

  // Each finished flight starts the wait for the next one.
  const [landed, setLanded] = useState(0);
  useEffect(() => {
    if (still || landed !== flights) return;
    let timer = 0;
    const wait = (seconds: number) => {
      timer = window.setTimeout(() => {
        if (document.hidden) wait(between(QUIET[0], QUIET[1]));
        else setFlight(plan(flights + 1));
      }, seconds * 1000);
    };
    wait(flights ? between(QUIET[0], QUIET[1]) : between(4, 8));
    return () => window.clearTimeout(timer);
  }, [still, landed, flights]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden motion-reduce:hidden"
    >
      {TWINKLES.map(([left, top, size, cycle, delay]) => (
        <span
          key={left}
          className="twinkle"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            animationDuration: `${cycle}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
      {flight && landed !== flight.id && (
        <div key={flight.id} className="absolute" style={flight.style}>
          <div
            className="shooting-star"
            onAnimationEnd={() => setLanded(flight.id)}
          />
        </div>
      )}
    </div>
  );
}
