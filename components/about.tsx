import { BrainCircuit, Cloud, Code2, Cpu } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/lib/data";

const icons = {
  code: Code2,
  cloud: Cloud,
  brain: BrainCircuit,
  cpu: Cpu,
};

const facts = [
  { label: "Based in", value: "Karnataka, India" },
  { label: "Studying", value: "B.E. CSE, GEC Ramanagara" },
  { label: "Focus", value: "Cloud · AI/ML · Embedded" },
  { label: "Status", value: "Shipping Amka" },
];

export function About() {
  return (
    <section id="about" className="border-t border-white/[0.06] py-20 md:py-28">
      <div className="wrap">
        <SectionHeading
          number="01"
          kicker="About"
          title="A builder's operating system."
          description="The short version: I like owning the whole stack — from schema and security rules to the last pixel."
        />

        <div className="mt-12 grid gap-10 min-[900px]:grid-cols-[0.95fr_1.05fr] min-[900px]:gap-10 lg:gap-14">
          <div>
            <Reveal>
              <p className="text-pretty text-lg leading-relaxed text-[#cdd2d9]">
                I&apos;m an 18-year-old developer and maker from Karnataka who loves taking
                ideas from zero to shipped — whether that&apos;s replacing physical campus
                notice boards with real-time cloud infrastructure, fine-tuning
                vision-language models under hackathon clocks, or writing custom
                MicroPython firmware for handheld consoles.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <dl className="mt-8 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                  >
                    <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-mute">
                      {fact.label}
                    </dt>
                    <dd className="text-[0.85rem] text-[#cdd2d9]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {skillGroups.map((group, index) => {
              const Icon = icons[group.icon];
              return (
                <Reveal key={group.title} delay={index * 70}>
                  <div className="card h-full p-5">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-7 w-7 place-items-center rounded-md border border-white/10 bg-white/[0.03] text-accent">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <h3 className="text-[0.82rem] font-semibold tracking-tight">
                        {group.title}
                      </h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span key={item} className="pill">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
