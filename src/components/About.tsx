import Education from "@/components/Education";
import Portrait from "@/components/Portrait";
import { about, links } from "@/content/site";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16 lg:gap-20">
        <Portrait />
        <div>
          <h2 className="section-title">Get to Know Me</h2>
          <div className="mt-7 space-y-4">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a className="button-main" href={links.resume} download>
              Download Resume
            </a>
            <a
              className="text-link"
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="text-link"
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </p>
        </div>
      </div>

      <Education />
    </section>
  );
}
