import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="border-t border-white/[0.06] py-20 md:py-28">
      <div className="wrap">
        <SectionHeading
          number="02"
          kicker="Experience"
          title="Shipped, not just studied."
          description="Two roles, one through-line: take a real problem, own the delivery, and put it in front of real users."
        />

        <ol className="mt-12 space-y-10">
          {experience.map((job, index) => (
            <li key={job.company} className="grid gap-4 md:grid-cols-[190px_1fr] md:gap-8">
              <div className="md:pr-1 md:text-right">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#aab1bb]">
                  {job.period}
                </p>
                <p className="mt-1.5 text-xs text-mute">{job.location}</p>
              </div>

              <Reveal delay={index * 80}>
                <div className="relative border-l border-white/10 pl-6">
                  <span
                    className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-ink bg-accent"
                    aria-hidden="true"
                  />
                  <div className="card card-hover p-5 md:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight">{job.role}</h3>
                        <p className="mt-1 text-sm text-mute">
                          {job.companyHref ? (
                            <a
                              href={job.companyHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-underline inline-flex items-center gap-1 text-[#d6dae0] hover:text-accent"
                            >
                              {job.company}
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="text-[#d6dae0]">{job.company}</span>
                          )}
                        </p>
                      </div>
                      {job.current ? <span className="pill pill-accent">Current</span> : null}
                    </div>

                    <p className="mt-4 text-[0.85rem] leading-relaxed text-[#c3c9d1]">
                      {job.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {job.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-2.5 text-[0.82rem] leading-relaxed text-mute"
                        >
                          <span
                            className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent/70"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                      {job.tags.map((tag) => (
                        <span key={tag} className="pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
