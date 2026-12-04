import { Code2, Sparkles, Users } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { community } from "@/lib/data";

const clubIcons = [Users, Code2];

export function Community() {
  return (
    <section id="community" className="border-t border-white/[0.06] py-20 md:py-28">
      <div className="wrap">
        <SectionHeading
          number="05"
          kicker="Leadership & Community"
          title="Learning in public, building in the open."
          description="Ambassadorships and maker communities that keep me close to the people shipping next."
        />

        <div className="mt-12 grid gap-3 min-[900px]:grid-cols-2">
          <Reveal className="min-[900px]:col-span-2">
            <div className="card relative overflow-hidden border-accent/20 p-6 md:p-8">
              <div
                className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full bg-accent/[0.12] blur-[80px]"
                aria-hidden="true"
              />
              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <span className="pill pill-accent">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Google Student Ambassador · 2026
                  </span>
                  <h3 className="mt-4 text-balance text-xl font-semibold tracking-tight md:text-2xl">
                    Selected in first year to represent Google on campus.
                  </h3>
                  <p className="mt-2.5 text-pretty text-sm leading-relaxed text-mute">
                    Leading Gemini product trials, study notebook walkthroughs, and campus
                    tech content at Government Engineering College, Ramanagara.
                  </p>
                </div>
                <div
                  className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-accent/25 bg-accent/[0.09]"
                  aria-hidden="true"
                >
                  <Sparkles className="h-7 w-7 text-accent" />
                </div>
              </div>
            </div>
          </Reveal>

          {community.slice(1).map((item, index) => {
            const Icon = clubIcons[index] ?? Users;
            return (
              <Reveal key={item.title} delay={index * 70}>
                <div className="card card-hover h-full p-5 md:p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-mute">
                      {item.meta}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-mute">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}

        </div>
      </div>
    </section>
  );
}
