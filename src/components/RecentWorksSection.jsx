import Link from "next/link";
import {
  FEATURED_WORKS_LARGE,
  FEATURED_WORKS_SMALL,
} from "@/data/landingData";

/* Where a card goes. Uses project.href if you set one in landingData,
   otherwise /Portfolio/<project.id> (the id must match the id in portfolioData). */
const projectHref = (project) => project.href || `/Portfolio/${project.id}`;

/* Tags line: "Branding | Print | OOH". Uses project.tags (array) if present,
   otherwise falls back to project.subtitle. */
const projectTags = (project) =>
  Array.isArray(project.tags) && project.tags.length
    ? project.tags.join(" | ")
    : project.subtitle;

function ProjectVisual({ project, large }) {
  const cardImage = project.imageSrc || project.logoSrc;

  return (
    <div
      className={`group relative isolate cursor-pointer overflow-hidden rounded-[clamp(14px,1.7vw,30px)] bg-gradient-to-br ${project.accent || ""} ${
        large ? "aspect-[345/337]" : "aspect-square"
      }`}
    >
      {cardImage ? (
        <img
          src={cardImage}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-rethink text-[clamp(18px,1.6vw,28px)] font-bold uppercase tracking-[0.06em] text-white">
            {project.title}
          </span>
        </div>
      )}
    </div>
  );
}

/* Large cards: white title on the left, tags on the right.
   Small cards: title and tags centred.
   FIX: text minimums raised so nothing is below 12px on phones
   (title 13 -> 15px, tags 10 -> 12px). Desktop sizes are unchanged. */
function ProjectMeta({ project, large }) {
  return (
    <div
      className={`mt-[clamp(10px,1vw,16px)] px-[clamp(6px,0.9vw,14px)] ${
        large
          ? "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
          : "flex flex-col items-center text-center"
      }`}
    >
      <h3
        className={`font-semibold leading-tight text-white transition-opacity duration-200 group-hover/card:opacity-80 ${
          large
            ? "text-[clamp(15px,1.1vw,19px)]"
            : "text-[clamp(15px,1.05vw,18px)]"
        }`}
      >
        {project.title}
      </h3>
      <p
        className={`font-light leading-snug text-white/80 ${
          large
            ? "text-[clamp(12px,0.78vw,14px)]"
            : "mt-[clamp(4px,0.4vw,8px)] text-[clamp(12px,0.75vw,14px)]"
        }`}
      >
        {projectTags(project)}
      </p>
    </div>
  );
}

/* One clickable card: the image, title and tags all open the project page. */
function ProjectCard({ project, large }) {
  return (
    <article>
      <Link
        href={projectHref(project)}
        aria-label={`View ${project.title} project`}
        className="group/card flex flex-col no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEED01]"
      >
        <ProjectVisual project={project} large={large} />
        <ProjectMeta project={project} large={large} />
      </Link>
    </article>
  );
}

export default function RecentWorksSection() {
  return (
    <section
      id="works"
      className="mx-auto max-w-[1728px] px-[clamp(16px,5vw,86px)] pb-[clamp(60px,6vw,110px)]"
    >
      {/* Centered Title + CTA */}
      <div className="flex flex-col items-center text-center">
        <h2 className="font-rethink text-[clamp(32px,3.8vw,68px)] font-bold uppercase leading-[1.05] text-white">
          Recent <span className="text-[#FEED01]">Works</span>
        </h2>

        {/* FIX 1: was <a href="#contact"> (jumped to the contact form). "View All Projects"
                  now opens the Portfolio page.
            FIX 2: text 11px -> 13px minimum on phones (still 16px max), and the button is
                  36px tall on phones instead of 28px so it is easier to tap.
            The + circle still rotates 90deg and fades yellow -> white on hover; the pill fades white -> yellow. */}
        <Link
          href="/Portfolio"
          className="gap-2 group mt-[clamp(12px,1.2vw,22px)] inline-flex items-center no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEED01]"
        >
          <span className="grid h-[clamp(36px,2.8vw,48px)] w-[clamp(36px,2.8vw,48px)] place-items-center rounded-full bg-[#FEED01] transition-[transform,translate,scale,rotate,background-color] duration-300 group-hover:rotate-90 group-hover:bg-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#000"
              strokeWidth="2.2"
              aria-hidden="true"
              className="h-[45%] w-[45%]"
            >
              <path d="M12 4v16M4 12h16" />
            </svg>
          </span>
          <span className="inline-flex h-[clamp(32px,2.3vw,40px)] items-center rounded-full bg-white px-[clamp(14px,1.2vw,22px)] text-[clamp(13px,0.7vw_+_8px,16px)] font-semibold text-black transition-colors duration-300 group-hover:bg-[#FEED01]">
            View All Projects
          </span>
        </Link>
      </div>

      {/* Row 1: 2 Large Cards */}
      <div className="mt-[clamp(24px,2.4vw,44px)] grid grid-cols-2 gap-[clamp(6px,0.7vw,12px)] max-[900px]:grid-cols-1 max-[900px]:gap-8">
        {FEATURED_WORKS_LARGE.map((project) => (
          <ProjectCard key={project.id} project={project} large />
        ))}
      </div>

      {/* Row 2: 3 Small Cards */}
      <div className="mt-[clamp(28px,3.6vw,64px)] grid grid-cols-3 gap-[clamp(6px,0.7vw,12px)] max-[1024px]:grid-cols-2 max-[1024px]:gap-6 max-[640px]:grid-cols-1">
        {FEATURED_WORKS_SMALL.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}