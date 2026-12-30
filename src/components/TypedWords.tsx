"use client";

import { useEffect, useState } from "react";
import { typedWords } from "@/content/site";
import { useReducedMotion } from "@/lib/useMediaQuery";

/** Types each word, holds it, deletes it and moves to the next. */
export default function TypedWords() {
  const still = useReducedMotion();
  const [{ word, length, deleting }, setState] = useState({
    word: 0,
    length: 0,
    deleting: false,
  });
  const text = typedWords[word];

  useEffect(() => {
    if (still) return;
    const full = length === text.length;
    const timer = setTimeout(
      () =>
        setState((now) => {
          if (!now.deleting && now.length === text.length)
            return { ...now, deleting: true };
          if (now.deleting && now.length === 0)
            return {
              word: (now.word + 1) % typedWords.length,
              length: 0,
              deleting: false,
            };
          return { ...now, length: now.length + (now.deleting ? -1 : 1) };
        }),
      full && !deleting ? 2000 : deleting ? 100 : 150,
    );
    return () => clearTimeout(timer);
  }, [still, length, deleting, text]);

  return (
    <p className="mt-2 text-[7vw] leading-tight font-semibold text-leaf md:mt-3 md:text-[2.6vw]">
      <span className="sr-only">{typedWords.join(", ")}</span>
      <span aria-hidden>
        {still ? text : text.slice(0, length)}
        <span className="animate-pulse font-normal">|</span>
      </span>
    </p>
  );
}
