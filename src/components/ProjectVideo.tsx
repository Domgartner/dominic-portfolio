"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectImage } from "@/content/projects";

/** Shows a still from the project, and loads the YouTube player only when asked. */
export default function ProjectVideo({
  name,
  video,
  tall,
  poster,
}: {
  name: string;
  video: string;
  /** The player is upright, though the still before it is not. */
  tall?: boolean;
  poster?: ProjectImage;
}) {
  const [playing, setPlaying] = useState(false);
  const frame =
    "relative block overflow-hidden rounded-2xl bg-space shadow-[0_24px_60px_#0007]";
  const wide = "aspect-video w-full";

  if (playing)
    return (
      <iframe
        src={`${video}?autoplay=1`}
        title={`${name} demo video`}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        className={`${frame} ${tall ? "mx-auto aspect-9/16 w-[min(100%,46svh)]" : wide}`}
      />
    );
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className={`group cursor-pointer ${frame} ${wide}`}
    >
      {poster && (
        <Image
          src={poster.src}
          alt=""
          fill
          sizes="(max-width: 767px) 92vw, 56vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      )}
      <span className="absolute inset-0 bg-linear-to-t from-space/80 to-transparent to-50%" />
      <span className="absolute bottom-[5%] left-[4%] flex items-center gap-3 rounded-full bg-(--accent) py-2.5 pr-5 pl-4 font-semibold text-ink">
        <svg viewBox="0 0 16 16" className="size-4 fill-current" aria-hidden>
          <path d="M3 1.5v13l11-6.5z" />
        </svg>
        Watch the demo
      </span>
    </button>
  );
}
