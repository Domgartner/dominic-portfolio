"use client";

import { useSyncExternalStore } from "react";
import { findProject } from "@/content/projects";
import { useHash } from "@/lib/useHash";

const pages = [
  ["Projects", "planet"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Contact", "contact"],
];

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const isScrolled = () => window.scrollY > 24;

/** Stays at the top of the screen. See-through until the pointer is on it. */
export default function Header() {
  const scrolled = useSyncExternalStore(subscribe, isScrolled, () => false);
  const hash = useHash();
  // An opened project covers the whole page, header included.
  if (findProject(hash)) return null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-2 font-semibold transition-[background-color,padding] duration-300 text-shadow-[0_0_10px_#0b0a24] has-focus-visible:bg-space/90 hover:bg-space/90 md:px-11 ${scrolled ? "bg-space/55 backdrop-blur-sm md:py-2.5" : "md:py-5"}`}
    >
      <a
        href="#planet"
        className="hidden py-2 text-lg hover:underline md:block"
      >
        Dominic Gartner
      </a>
      <nav aria-label="Main" className="w-full md:w-auto">
        <ul className="flex justify-between gap-2 md:gap-7">
          {pages.map(([name, id]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="block py-2 underline-offset-4 hover:underline md:text-lg"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
