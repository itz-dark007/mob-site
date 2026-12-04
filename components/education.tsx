import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="border-t border-white/[0.06] py-20 md:py-28">
      <div className="wrap">
        <SectionHeading
          number="06"
          kicker="Education"
          title="Foundations, in progress."
          description="Formal CS training, currently in first year — paired with a lot of shipping outside the syllabus."
        />

        <div className="mt-12 grid gap-3 md:grid-cols-2">
          {education.map((entry, index) => (
            <Reveal key={entry.degree} delay={index * 70}>
              <div className="card card-hover h-full p-5 md:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-accent">
                    <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span className="pill">{entry.period}</span>
                </div>
                <h3 className="mt-5 text-base font-semibold leading-snug tracking-tight">
                  {entry.degree}
                </h3>
                <p className="mt-1.5 text-sm text-[#cdd2d9]">{entry.school}</p>
                <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-mute">
                  {entry.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
