"use client";

import { useState, type CSSProperties } from "react";
import { skills, type Skill } from "@/content/site";

const groups = [
  { category: "languages", color: "#8fe06a" },
  { category: "technologies", color: "#ff9a80" },
  { category: "other", color: "#ffd25e" },
] as const;

/** One category: its skills in large type, and the picked skill's description right below them. */
function Group({
  category,
  color,
  list,
}: {
  category: Skill["category"];
  color: string;
  list: Skill[];
}) {
  const [picked, setPicked] = useState(list[0]);

  return (
    <div
      style={{ "--accent": color } as CSSProperties}
      className="grid gap-x-8 gap-y-4 border-t border-cloud/20 py-8 lg:grid-cols-[250px_1fr]"
    >
      <h3 className="flex items-center gap-3.5 self-start text-2xl leading-tight font-bold tracking-tight capitalize lg:mt-1.5">
        <span
          aria-hidden
          className="size-7 rounded-full bg-(--accent) shadow-[inset_-7px_-5px_9px_#2a115599,0_0_26px_-4px_var(--accent)]"
        />
        {category}
      </h3>
      <div>
        <ul className="-ml-3 flex flex-wrap gap-x-1 gap-y-1 md:-ml-4 md:gap-x-2">
          {list.map((skill) => (
            <li key={skill.name}>
              <button
                type="button"
                aria-pressed={skill === picked}
                onClick={() => setPicked(skill)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setPicked(skill);
                }}
                className="cursor-pointer rounded-2xl px-3 py-1.5 text-left text-[25px] leading-tight font-bold tracking-[-0.025em] transition-colors duration-200 aria-pressed:bg-(--accent) aria-pressed:text-ink md:px-4 md:text-[clamp(28px,2.7vw,38px)]"
              >
                {skill.name}
              </button>
            </li>
          ))}
        </ul>
        {/* Every description shares one spot, so the page keeps its height when the pick changes. */}
        <div
          aria-live="polite"
          className="mt-5 grid text-(--accent) md:text-xl"
        >
          {list.map((skill) => (
            <p
              key={skill.name}
              className={`col-start-1 row-start-1 leading-normal transition-opacity duration-200 ${skill === picked ? "" : "invisible opacity-0"}`}
            >
              {skill.description}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title mb-9">Skills &amp; Tools</h2>
      {groups.map(({ category, color }) => (
        <Group
          key={category}
          category={category}
          color={color}
          list={skills.filter((skill) => skill.category === category)}
        />
      ))}
    </section>
  );
}
