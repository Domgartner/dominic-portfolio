"use client";

import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
};
const isScrolled = () => window.scrollY > window.innerHeight / 2;

/** Arrow in the bottom left corner that appears once the visitor has scrolled down. */
export default function BackToTop() {
  const shown = useSyncExternalStore(subscribe, isScrolled, () => false);
  return (
    <a
      href="#planet"
      aria-label="Back to top"
      title="Back to top"
      className={`fixed bottom-4 left-4 z-40 grid size-12 place-items-center rounded-full border-2 border-cloud bg-space transition-[opacity,translate,visibility,background-color,color] duration-300 hover:border-leaf hover:bg-leaf hover:text-leaf-ink md:bottom-6 md:left-6 md:size-14 ${shown ? "" : "invisible translate-y-3 opacity-0"}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="size-6 fill-none stroke-current stroke-[2.5]"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20V5M5.5 11.5 12 5l6.5 6.5" />
      </svg>
    </a>
  );
}
