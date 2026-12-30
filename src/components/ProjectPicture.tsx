"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ProjectImage } from "@/content/projects";

/** A project picture that opens at full size when clicked. */
export default function ProjectPicture({
  image: { src, alt, width, height },
  sizes,
}: {
  image: ProjectImage;
  sizes: string;
}) {
  const large = useRef<HTMLDialogElement>(null);
  return (
    <figure>
      <button
        type="button"
        aria-label={`Enlarge picture: ${alt}`}
        onClick={() => large.current?.showModal()}
        className="block w-full cursor-zoom-in overflow-hidden rounded-xl shadow-[0_18px_44px_#0006] transition-transform duration-300 hover:scale-[1.015]"
      >
        <Image
          src={src}
          alt=""
          width={width}
          height={height}
          sizes={sizes}
          className="w-full"
        />
      </button>
      <figcaption className="mt-3 text-[0.88em] text-cloud/80">
        {alt}
      </figcaption>
      <dialog
        ref={large}
        aria-label={alt}
        onClick={() => large.current?.close()}
        className="m-auto max-h-none max-w-none bg-transparent backdrop:bg-space/90"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="94vw"
          className="h-auto max-h-[82svh] w-auto max-w-[94vw] cursor-zoom-out rounded-xl"
        />
        <button
          type="button"
          className="button-line mx-auto mt-4 block! px-5! py-2.5!"
        >
          Close picture
        </button>
      </dialog>
    </figure>
  );
}
