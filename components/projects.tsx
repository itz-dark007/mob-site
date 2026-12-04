"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AmkaLogo } from "@/components/amka-logo";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { projectFilters, projects, type Filter } from "@/lib/data";

export function Projects() {
  const [active, setActive] = useState<Filter>("All");

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((project) => project.category === active)),
    [active]
  );

  const countFor = (filter: Filter) =>
    filter === "All" ? projects.length : projects.filter((project) => project.category === filter).length;

  return (
    <section id="projects" className="border-t border-white/[0.06] py-20 md:py-28">
      <div className="wrap">
        <SectionHeading
          number="03"
          kicker="Featured Projects"
          title="Things I've actually shipped."
          description="Cloud infrastructure, fine-tuned vision models, embedded firmware, and games built under jam clocks."
        />

        <Reveal>
          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {projectFilters.map((filter) => {
              const isActive = active === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActive(filter)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.1em] transition-colors ${
                    isActive
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-white/10 bg-white/[0.02] text-mute hover:border-white/25 hover:text-white"
                  }`}
                >
                  {filter}
                  <span className={isActive ? "text-accent-ink/60" : "text-mute/60"}>
                    {countFor(filter)}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {filtered.length} {active === "All" ? "" : active} projects.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {filtered.map((project, index) => {
            const featured = project.id === "amka";
            const fullWidth = featured || filtered.length === 1;
            return (
              <article
                key={`${active}-${project.id}`}
                className={`card card-hover rise flex flex-col p-5 md:p-6 ${
                  fullWidth ? "md:col-span-2 border-accent/20" : ""
                }`}
                style={{ animationDelay: `${index * 55}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[0.6rem] text-mute">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="pill">{project.category}</span>
                    {project.metric ? (
                      <span className="pill pill-accent">{project.metric}</span>
                    ) : null}
                  </div>
                  <span className="shrink-0 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-mute">
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight">
                  {featured ? <AmkaLogo /> : project.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#cdd2d9]">{project.tagline}</p>
                <p className="mt-3 text-pretty text-[0.82rem] leading-relaxed text-mute">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.06] pt-4 md:pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span key={tech} className="pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex shrink-0 items-center gap-1.5 text-[0.78rem] font-medium text-accent transition-colors hover:text-white"
                    >
                      Visit live
                      <ArrowUpRight className="arrow-shift h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
