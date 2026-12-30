import type { Description, Part } from "@/content/descriptions/types";
import type { ProjectImage } from "@/content/projects";
import ProjectPicture from "./ProjectPicture";

const row = "grid gap-x-[2.6em] gap-y-7 @2xl:grid-cols-2";

function Block({
  part,
  main,
  images,
  alone,
  ruled,
}: {
  part: Part;
  main?: boolean;
  images: ProjectImage[];
  alone: boolean;
  /** Whether a line separates it from what comes before. */
  ruled: boolean;
}) {
  const Title = main ? "h2" : "h3";
  return (
    <div
      className={`${ruled ? "border-t border-(--accent)/30 pt-[1.6em]" : ""} ${images.length || alone ? "@2xl:col-span-2" : ""} ${images.length ? row : ""}`}
    >
      <div>
        <Title
          data-wording
          className={`leading-tight font-bold tracking-[-0.02em] text-balance ${main ? "text-[1.75em]" : "text-[1.3em] text-(--accent)"}`}
        >
          {part.title}
        </Title>
        {part.body && (
          <div data-wording className="project-text mt-[0.8em] max-w-[44em]">
            {part.body}
          </div>
        )}
      </div>
      {images.length > 0 && (
        <div className="space-y-7">
          {images.map((image) => (
            <ProjectPicture
              key={image.src}
              image={image}
              sizes="(max-width: 767px) 92vw, (max-width: 1200px) 55vw, 28vw"
            />
          ))}
        </div>
      )}
    </div>
  );
}

/** Lists the parts in order, with the pictures that show each one, and pairs up those without pictures. */
function arrange(sections: Description["sections"], images: ProjectImage[]) {
  const blocks = sections
    .flatMap(({ parts = [], ...section }) => [
      { part: section as Part, main: true, leads: parts.length > 0 },
      ...parts.map((part) => ({ part, main: false, leads: false })),
    ])
    .map((item, i, all) => ({
      ...item,
      images: images.filter(({ beside }) => beside === item.part.title),
      alone: true,
      ruled: i === 0 || Boolean(all[i - 1].part.body),
    }));
  const canPair = (at: number) =>
    Boolean(blocks[at]?.part.body) && !blocks[at].images.length;
  for (let i = 0; i < blocks.length; i++) {
    if (!canPair(i) || !canPair(i + 1)) continue;
    // A section that introduces parts keeps its own row, and its parts stay together.
    if (blocks[i].leads || blocks[i].main !== blocks[i + 1].main) continue;
    blocks[i].alone = blocks[i + 1].alone = false;
    i++;
  }
  return blocks;
}

/** Each part sits next to the pictures that show it. Parts without pictures pair up in two columns. */
export default function ProjectWriteUp({
  sections,
  images,
}: {
  sections: Description["sections"];
  images: ProjectImage[];
}) {
  return (
    <div className="mt-[3em] grid gap-x-[2.6em] gap-y-[2.4em] @2xl:grid-cols-2">
      {arrange(sections, images).map((block) => (
        <Block
          key={block.part.title}
          part={block.part}
          main={block.main}
          images={block.images}
          alone={block.alone}
          ruled={block.ruled}
        />
      ))}
    </div>
  );
}
