"use client";

import { useEffect, useRef, useState } from "react";
import { signaturePath } from "@/content/site";

/** Draws itself the first time it scrolls into view. */
export default function Signature() {
  const ref = useRef<SVGSVGElement>(null);
  const [draw, setDraw] = useState(false);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setDraw(true);
        watcher.disconnect();
      },
      { threshold: 0.6 },
    );
    watcher.observe(svg);
    return () => watcher.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 227 147"
      fill="none"
      role="img"
      aria-label="Dominic Gartner's signature"
      className="mt-1 w-[170px] md:mt-auto md:w-[200px] lg:w-[14em]"
    >
      <path
        d={signaturePath}
        data-draw={draw}
        className="signature-line stroke-signature"
        strokeWidth="6"
      />
    </svg>
  );
}
