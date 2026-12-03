import Link from "next/link";
import {
  FEATURED_WORKS_LARGE,
  FEATURED_WORKS_SMALL,
} from "@/data/landingData";

/* Where a card goes. Uses project.href if you set one in landingData,
   otherwise /Portfolio/<project.id> (the id must match the id in portfolioData). */
const projectHref = (project) => project.href || `/Portfolio/${project.id}`;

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

function ProjectMeta({ project, large }) {
  return (
    <div className="mt-[clamp(10px,1vw,16px)] flex items-start justify-between gap-3 px-[clamp(6px,0.9vw,14px)]">
      <div className="min-w-0">
        <h3
          className={`font-medium uppercase leading-tight text-[#FEED01] transition-opacity duration-200 group-hover/card:opacity-80 ${
            large
              ? "text-[clamp(13px,1.05vw,18px)]"
              : "text-[clamp(12px,0.95vw,16px)]"
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`mt-[clamp(6px,0.6vw,10px)] font-light leading-snug text-white ${
            large
              ? "text-[clamp(10px,0.75vw,13px)]"
              : "text-[clamp(9px,0.65vw,11px)]"
          }`}
        >
          {project.subtitle}
        </p>
      </div>

      <div
        className={`flex shrink-0 flex-wrap justify-end gap-[clamp(4px,0.4vw,7px)] ${
          large ? "max-w-[44%]" : "max-w-[46%]"
        } max-[720px]:max-w-[55%]`}
      >
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center whitespace-nowrap rounded-[4px] bg-[#F0F0F0] px-[clamp(6px,0.6vw,11px)] py-[clamp(2px,0.25vw,5px)] text-[clamp(8px,0.62vw,12px)] font-medium text-black"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

/* One clickable card: the image, title, subtitle and tags all open the project page. */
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

        <a
          href="#contact"
          className="group mt-[clamp(10px,1vw,18px)] inline-flex items-center ]"
        >
          <span className="grid h-[clamp(26px,2.4vw,42px)] w-[clamp(26px,2.4vw,42px)] place-items-center rounded-full bg-[#FEED01] transition-transform duration-300 group-hover:rotate-90">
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
          <span className="inline-flex h-[clamp(22px,2vw,34px)] items-center rounded-full bg-white px-[clamp(10px,1vw,18px)] text-[clamp(9px,0.7vw,13px)] font-semibold text-black transition-colors duration-200 group-hover:bg-[#FEED01]">
            View All Projects
          </span>
        </a>
      </div>

      {/* Row 1: 2 Large Cards */}
      <div className="mt-[clamp(24px,2.4vw,44px)] grid grid-cols-2 gap-[clamp(6px,0.9vw,16px)] max-[900px]:grid-cols-1 max-[900px]:gap-8">
        {FEATURED_WORKS_LARGE.map((project) => (
          <ProjectCard key={project.id} project={project} large />
        ))}
      </div>

      {/* Row 2: 3 Small Cards */}
      <div className="mt-[clamp(20px,2.2vw,40px)] grid grid-cols-3 gap-[clamp(6px,0.9vw,16px)] max-[1024px]:grid-cols-2 max-[1024px]:gap-6 max-[640px]:grid-cols-1">
        {FEATURED_WORKS_SMALL.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}