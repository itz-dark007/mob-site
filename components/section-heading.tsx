import { Reveal } from "@/components/reveal";

type SectionHeadingProps = {
  number: string;
  kicker: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  number,
  kicker,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.7rem] text-accent">{number}</span>
            <span className="h-px w-8 bg-white/20" aria-hidden="true" />
            <span className="eyebrow">{kicker}</span>
          </div>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.035em] md:text-[2.6rem] md:leading-[1.05]">
            {title}
          </h2>
        </div>
        {description ? (
          <p className="max-w-sm text-pretty text-sm leading-relaxed text-mute md:pb-1.5">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
