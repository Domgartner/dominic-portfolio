"use client";

import { useEffect, useState } from "react";

/** Shown at least this long after the visit starts, so that a fast load does not flash it. */
const SHORTEST_MS = 1400;
/** The page shows after this long, even if something is still loading. */
const LONGEST_MS = 7000;

/** Runs once around the planet. Drawn twice, side by side, so that the turn has no seam. */
function Land({ x }: { x: number }) {
  return (
    <g transform={`translate(${x})`}>
      <path d="M22 18C34 8 58 12 66 24 74 35 60 40 62 50 64 62 52 80 43 76 34 72 40 58 31 50 21 42 10 30 22 18Z" />
      <path d="M96 30C106 20 124 24 130 34 135 43 126 48 116 47 105 46 88 40 96 30Z" />
      <path d="M118 62C130 55 150 58 153 68 156 79 140 88 128 84 117 81 108 69 118 62Z" />
      <path d="M150 14C162 8 182 14 184 24 186 33 172 36 162 32 153 29 141 20 150 14Z" />
      <path d="M78 82C84 77 94 80 94 86 94 92 76 91 78 82Z" />
    </g>
  );
}

/**
 * Covers the page while it loads: a small planet with a rocket in orbit. It
 * then grows into the real planet below it. It is part of the first HTML and
 * moves with CSS alone, so it runs before and while the scripts load.
 */
export default function Loader({
  ready,
  landing,
}: {
  /** Whether the planet below can be shown. */
  ready: boolean;
  /** Whether that planet is in view, for this one to grow into. */
  landing: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [late, setLate] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let shortest = 0;
    // Both times count from the start of the visit, as performance.now() does.
    const wait = () => {
      shortest = window.setTimeout(
        () => setLoaded(true),
        Math.max(0, SHORTEST_MS - performance.now()),
      );
    };
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
    const longest = window.setTimeout(
      () => setLate(true),
      Math.max(0, LONGEST_MS - performance.now()),
    );
    return () => {
      window.removeEventListener("load", wait);
      window.clearTimeout(shortest);
      window.clearTimeout(longest);
    };
  }, []);

  if (gone) return null;
  const done = (ready && loaded) || late;
  return (
    <div
      aria-hidden
      className="loader"
      data-leave={done ? (landing ? "land" : "fade") : undefined}
      onAnimationEnd={({ animationName }) => {
        if (animationName === "loader-leave") setGone(true);
      }}
    >
      <noscript>
        <style>{".loader{display:none}"}</style>
      </noscript>
      <div className="loader-sky" />
      <div className="loader-planet">
        <div className="loader-globe">
          <svg viewBox="0 0 400 100" className="loader-land">
            <Land x={0} />
            <Land x={200} />
          </svg>
        </div>
        <div className="loader-orbit">
          <div className="loader-trail" />
          <svg viewBox="0 0 40 64" className="loader-rocket">
            <path d="M14 47 20 64 26 47Z" fill="#ffd25e" />
            <path d="M11 30 3 46 13 43ZM29 30 37 46 27 43Z" fill="#f1503c" />
            <path d="M20 1C31 12 32 32 27 48H13C8 32 9 12 20 1Z" fill="#f4efff" />
            <path d="M20 1C25 6 28 12 29 18H11C12 12 15 6 20 1Z" fill="#f1503c" />
            <circle cx="20" cy="27" r="4.5" fill="#2a1155" />
          </svg>
        </div>
      </div>
    </div>
  );
}
