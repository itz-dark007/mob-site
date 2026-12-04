import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { awards } from "@/lib/data";

export function Awards() {
  return (
    <section id="awards" className="border-t border-white/[0.06] py-20 md:py-28">
      <div className="wrap">
        <SectionHeading
          number="04"
          kicker="Honors & Awards"
          title="Proof of work, judged."
          description="Hackathon podiums, expo wins, and a leadership selection — all earned while shipping."
        />

        <div className="mt-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.012]">
          {awards.map((award, index) => (
            <Reveal
              key={`${award.title}-${award.date}`}
              delay={index * 60}
              className="border-b border-white/[0.06] last:border-b-0"
            >
              <div className="grid gap-2.5 px-5 py-5 transition-colors hover:bg-white/[0.025] md:grid-cols-[112px_1fr_56px] md:items-start md:gap-6 md:px-6">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-mute">
                  {award.date}
                </p>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[0.95rem] font-semibold tracking-tight">
                      {award.title}
                    </h3>
                    {award.highlight ? <span className="pill pill-accent">Podium</span> : null}
                  </div>
                  <p className="mt-1 text-[0.8rem] text-[#cdd2d9]">{award.org}</p>
                  <p className="mt-1.5 max-w-2xl text-pretty text-[0.8rem] leading-relaxed text-mute">
                    {award.detail}
                  </p>
                </div>
                <p className="font-mono text-[0.68rem] text-mute md:text-right">{award.year}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
