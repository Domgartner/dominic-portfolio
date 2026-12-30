"use client";

import Image from "next/image";
import { useState } from "react";

/** The character's pictures all share one square frame, so they stack exactly. */
function Part({ name, className = "" }: { name: string; className?: string }) {
  return (
    <Image
      src={`/character/${name}.webp`}
      alt=""
      width={1000}
      height={1000}
      sizes="(max-width: 767px) 90vw, 38vw"
      className={`absolute inset-0 size-full ${className}`}
    />
  );
}

/** Dominic's photo. Pointing at it flips it over to a character that smiles and waves. */
export default function Portrait() {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={flipped}
      data-flipped={flipped}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setFlipped(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setFlipped(false);
      }}
      onClick={(event) => {
        // A mouse has already flipped it by pointing. Taps and keys toggle it.
        const { pointerType } = event.nativeEvent as PointerEvent;
        if (pointerType !== "mouse") setFlipped(!flipped);
      }}
      onBlur={() => setFlipped(false)}
      className="portrait block aspect-square w-full rounded-full shadow-[0_0_90px_#3d7dff66]"
    >
      <span className="portrait-card">
        <span className="portrait-side">
          <Image
            src="/dominic-gartner.webp"
            alt="Dominic Gartner in a light purple shirt, standing outdoors"
            width={1050}
            height={1400}
            sizes="(max-width: 767px) 90vw, 38vw"
            className="size-full object-cover object-[46%_26%]"
          />
        </span>
        <span className="portrait-side portrait-back">
          <Part name="torso" />
          <span className="portrait-head">
            <Part name="calm" />
            <Part name="grin" className="portrait-grin" />
            <Part name="blink" className="portrait-blink" />
          </span>
          <Part name="arm" className="portrait-arm" />
        </span>
      </span>
    </button>
  );
}
