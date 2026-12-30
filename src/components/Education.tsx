import { certifications, education } from "@/content/site";

/** Splits "GPA: 3.89/4.0" or "Dean's List x4" into its name and its figure. */
function splitFigure(achievement: string) {
  const [, name, figure] = achievement.match(/^(.*?):?\s+(\S+)$/) ?? [];
  return { name: name ?? achievement, figure };
}

const row =
  "flex items-baseline justify-between gap-6 border-t border-white/15 py-3.5";

export default function Education() {
  return (
    <div className="mt-16 md:mt-24">
      <h2 className="text-4xl leading-tight font-bold tracking-[-0.03em] md:text-5xl">
        Education &amp; Certifications
      </h2>
      <div className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-[2fr_3fr] lg:gap-x-24">
        <div>
          <h3 className="text-2xl leading-tight font-bold tracking-tight">
            {education.institution}
          </h3>
          <p className="mt-1">{education.degree}</p>
          <p className="text-leaf">{education.dates}</p>
        </div>
        <div>
          <ul className="border-b border-white/15">
            {education.achievements.map((achievement) => {
              const { name, figure } = splitFigure(achievement);
              return (
                <li key={achievement} className={row}>
                  <span className="font-bold">{name}</span>{" "}
                  <span className="shrink-0">{figure}</span>
                </li>
              );
            })}
          </ul>
          {/* <ul className="mt-8 border-b border-white/15">
            {certifications.map(({ title, issued }) => (
              <li key={title} className={row}>
                <h3 className="font-bold">{title}</h3>
                <p className="shrink-0">Issued: {issued}</p>
              </li>
            ))}
          </ul> */}
        </div>
      </div>
    </div>
  );
}
