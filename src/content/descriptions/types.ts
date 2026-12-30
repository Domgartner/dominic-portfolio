import type { ReactNode } from "react";

export type Part = { title: string; body?: ReactNode };

/** A project's write-up: an opening, then titled sections that may hold smaller parts. */
export type Description = {
  intro: ReactNode;
  sections: (Part & { parts?: Part[] })[];
};
