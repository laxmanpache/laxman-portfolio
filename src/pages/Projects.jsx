import { ExternalLink, Rocket } from "lucide-react";
import { GithubIcon } from "../components/SocialIcons";
import { isEmpty } from "lodash";

import { useScrollReveal } from "../hooks/useScrollReveal";

const projects = [
  {
    title: "Flipkart Clone",
    description:
      "A full-stack e-commerce application replicating Flipkart's core features. Built with React for the frontend and Firebase for backend services, it includes user authentication, product browsing, shopping cart, and order management.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    liveUrl: "",
    githubUrl: "https://github.com/laxmanpache/flipkartclone",
    gradient: "from-primary-500 to-accent-purple",
    accent: "text-primary-500",
  },
  {
    title: "NextBlog",
    description:
      "A full-stack blog application built with modern web technologies. Features include creating, reading, and managing blog posts with a clean, responsive interface.",
    tags: ["React", "Firebase"],
    liveUrl: "https://nextblog-bay-beta.vercel.app/",
    githubUrl: "https://github.com/laxmanpache/nextblog",
    gradient: "from-primary-500 to-accent-purple",
    accent: "text-primary-500",
  },
];

export default function Projects() {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef} className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      {/* Section header */}
      <div className="text-center">
        <p className="animate-on-scroll text-sm font-semibold uppercase tracking-widest text-primary-500">
          What I&apos;ve built
        </p>
        <h1 className="animate-on-scroll stagger-1 mt-3 font-heading text-4xl font-bold text-[var(--text-heading)] sm:text-5xl">
          My <span className="gradient-text">Projects</span>
        </h1>
        <p className="animate-on-scroll stagger-2 mx-auto mt-4 max-w-xl text-[var(--text)]">
          A selection of projects that showcase my skills and passion for
          building.
        </p>
      </div>

      {/* Project cards */}
      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {projects.map((project, i) => (
          <div
            key={project.title}
            className={`animate-on-scroll stagger-${i + 1} group rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] overflow-hidden card-hover`}
          >
            {/* Gradient header */}
            <div
              className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}
            >
              <div className="absolute inset-0 bg-black/10" />
              <span className="relative z-10 font-heading text-4xl font-bold text-white/90">
                {project.title}
              </span>
              {/* Decorative circles */}
              <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/10" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/5" />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="font-heading text-xl font-bold text-[var(--text-heading)]">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
                {project.description}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-heading)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="mt-6 flex gap-3">
                {!isEmpty(project?.liveUrl) && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg gradient-bg px-4 py-2 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-primary-500/25 hover:-translate-y-0.5"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text-heading)] transition-all hover:border-primary-300 hover:bg-primary-50 hover:-translate-y-0.5 dark:hover:bg-primary-900/20"
                >
                  <GithubIcon size={14} />
                  Source
                </a>
              </div>
            </div>
          </div>
        ))}

        {/* Coming soon placeholder */}
        <div className="animate-on-scroll stagger-2 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--border)] p-12 text-center">
          <div className="rounded-full bg-primary-50 p-4 dark:bg-primary-900/30">
            <Rocket size={32} className="text-primary-500" />
          </div>
          <h3 className="mt-4 font-heading text-lg font-semibold text-[var(--text-heading)]">
            More Coming Soon
          </h3>
          <p className="mt-2 text-sm text-[var(--text)]">
            I&apos;m always working on something new. Check back later for more
            projects!
          </p>
        </div>
      </div>
    </div>
  );
}
