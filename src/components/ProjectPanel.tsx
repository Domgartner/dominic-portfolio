"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects, type Project } from "@/content/projects";
import { links } from "@/content/site";
import ProjectPicture from "./ProjectPicture";
import ProjectVideo from "./ProjectVideo";
import ProjectWriteUp from "./ProjectWriteUp";

const action =
  "rounded-full border-2 border-(--accent) px-5 py-2.5 font-semibold transition-[filter,background-color]";

/** An opened project: its landmark and name on the left, its story on the right. On phones they stack. */
export default function ProjectPanel({
  project,
  live,
}: {
  project: Project;
  live: boolean;
}) {
  const { slug, name, date, tags, technologies, dependencies } = project;
  const { repo, video, tallVideo, images, description } = project;
  const heading = useRef<HTMLHeadingElement>(null);
  const index = projects.indexOf(project);
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const cover = images.find((image) => image.cover);

  useEffect(() => heading.current?.focus({ preventScroll: true }), []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-name"
      className="no-scrollbar absolute inset-0 overflow-y-auto overscroll-contain text-[17px] md:overflow-hidden lg:text-[clamp(17px,1.05vw,26px)]"
    >
      <a
        href="#planet"
        className="button-line fixed top-4 left-4 z-20 px-4! py-2.5! md:top-7 md:left-[3vw] md:px-5!"
      >
        Back to the planet
      </a>
      {!live && (
        <Image
          src={`/icons/${slug}.webp`}
          alt=""
          width={400}
          height={400}
          className="absolute top-[7svh] left-1/2 w-[30svh] -translate-x-1/2 md:top-[42%] md:left-[20%] md:w-[24vw]"
        />
      )}

      <div className="mt-[40svh] rounded-t-[28px] bg-(--deep) px-5 pt-7 md:absolute md:top-[104px] md:left-[3vw] md:mt-0 md:w-[34vw] md:bg-transparent md:p-0">
        <h1
          id="project-name"
          ref={heading}
          tabIndex={-1}
          className="text-[40px] leading-[0.98] font-bold tracking-[-0.035em] text-balance outline-none md:text-[min(4.3vw,9svh)]"
        >
          {name}
        </h1>
        <p className="mt-3 text-[1.1em] text-(--accent)">
          {[date, ...tags].join(", ")}
        </p>
        {(project.live || repo) && (
          <p className="mt-5 flex flex-wrap gap-3">
            {project.live && (
              <a
                className={`${action} bg-(--accent) text-ink hover:brightness-110`}
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the live site
              </a>
            )}
            {repo && (
              <a
                className={`${action} hover:bg-(--accent)/20`}
                href={repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the code
              </a>
            )}
          </p>
        )}
      </div>

      <article
        tabIndex={0}
        aria-label={`About ${name}`}
        className="panel-in no-scrollbar @container flex flex-col *:shrink-0 bg-(--deep) px-5 pt-8 pb-10 md:absolute md:inset-y-0 md:right-0 md:w-[60%] md:overflow-y-auto md:overscroll-contain md:rounded-l-[36px] md:px-[3.4vw] md:py-[3.4vw] md:shadow-[-30px_0_80px_#0006]"
      >
        {video ? (
          <ProjectVideo
            name={name}
            video={video}
            tall={tallVideo}
            poster={cover}
          />
        ) : (
          cover && (
            <ProjectPicture
              image={cover}
              sizes="(max-width: 767px) 92vw, 56vw"
            />
          )
        )}

        <div
          data-wording
          className={`project-text ${description.sections.length ? "mt-[1.6em] text-[1.2em] first:mt-0" : "text-[1.2em] lg:text-[1.5em]"}`}
        >
          {description.intro}
        </div>

        <dl className="mt-[2em] grid gap-x-[2.6em] gap-y-5 @2xl:grid-cols-2">
          <div className={dependencies.length ? "" : "@2xl:col-span-2"}>
            <dt className="font-semibold text-(--accent)">Technologies</dt>
            <dd className="mt-1 text-[1.1em]">{technologies.join(", ")}</dd>
          </div>
          {dependencies.length > 0 && (
            <div>
              <dt className="font-semibold text-(--accent)">Dependencies</dt>
              <dd className="mt-1 text-[1.1em] break-words">
                {dependencies.join(", ")}
              </dd>
            </div>
          )}
        </dl>

        {description.sections.length > 0 && (
          <ProjectWriteUp sections={description.sections} images={images} />
        )}

        <nav aria-label="More projects" className="mt-auto pt-[3.4em]">
          <a
            href={`#${next.slug}`}
            className="group flex items-center justify-between gap-4 rounded-3xl bg-space/45 py-3 pr-4 pl-[1.6em] hover:bg-space/70"
          >
            <span>
              <span className="block text-(--accent)">Next project</span>
              <span className="mt-1 block text-[1.6em] leading-tight font-bold tracking-[-0.02em]">
                {next.name}
              </span>
            </span>
            <Image
              src={`/icons/${next.slug}.webp`}
              alt=""
              width={240}
              height={240}
              className="size-[7em] shrink-0 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
            />
          </a>
          <a
            href={`#${previous.slug}`}
            className="text-link mt-4 inline-block hover:text-(--accent)!"
          >
            Previous project: {previous.name}
          </a>
        </nav>
        <p className="mt-4 text-cloud/80">
          Note: Only some projects are included here. View my{" "}
          <a
            className="font-semibold underline underline-offset-4 hover:text-(--accent)"
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub profile
          </a>{" "}
          for all my projects.
        </p>
      </article>

      <nav
        aria-label="All projects"
        className="absolute bottom-5 left-[3vw] hidden w-[34vw] justify-between rounded-2xl bg-space/70 p-1.5 md:flex"
      >
        {projects.map((item) => (
          <a
            key={item.slug}
            href={`#${item.slug}`}
            title={item.name}
            aria-current={item.slug === slug ? "true" : undefined}
            className="min-w-0 flex-1 rounded-xl p-[2px] hover:bg-white/15 aria-[current]:bg-(--accent)/30"
          >
            <Image
              src={`/icons/${item.slug}.webp`}
              alt={item.name}
              width={120}
              height={120}
              className="mx-auto aspect-square w-full max-w-16 object-contain"
            />
          </a>
        ))}
      </nav>
    </div>
  );
}
