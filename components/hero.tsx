import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";
import { AmkaLogo } from "@/components/amka-logo";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { TextScramble } from "@/components/motion-primitives/text-scramble";
import { heroHighlights, profile } from "@/lib/data";

const socials = [
  { href: profile.github, label: "GitHub", icon: GithubIcon },
  { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon },
  { href: `mailto:${profile.emailAlt}`, label: "Email", icon: Mail },
  { href: profile.product, label: "Live product — Amka", icon: null },
];

export function Hero() {
  return (
    <section id="top" className="relative pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="wrap">
        <div className="grid gap-12 min-[900px]:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] min-[900px]:items-start min-[900px]:gap-10 lg:gap-14">
          <div>
            <div className="rise flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-accent">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Currently building Amka
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-mute">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {profile.location}
              </span>
            </div>

            <h1
              aria-label="Shashank Kumar"
              className="rise mt-7 text-[clamp(2.9rem,6.6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
              style={{ animationDelay: "60ms" }}
            >
              <span className="block">
                <span className="relative inline-block align-top">
                  <span className="invisible whitespace-nowrap" aria-hidden="true">
                    Shashank
                  </span>
                  <TextScramble
                    as="span"
                    className="absolute inset-0 whitespace-nowrap"
                    duration={0.84}
                    speed={0.04}
                  >
                    Shashank
                  </TextScramble>
                </span>
              </span>
              <span className="block">
                <span className="relative inline-block align-top">
                  <span className="invisible whitespace-nowrap" aria-hidden="true">
                    Kumar
                  </span>
                  <TextScramble
                    as="span"
                    className="absolute inset-0 whitespace-nowrap"
                    duration={0.84}
                    speed={0.04}
                  >
                    Kumar
                  </TextScramble>
                </span>
                <span className="text-accent">.</span>
              </span>
            </h1>

            <TextEffect
              as="p"
              per="word"
              preset="fade-in-blur"
              speedReveal={1.1}
              speedSegment={0.3}
              className="rise mt-5 text-lg font-medium tracking-[-0.015em] text-white/90 md:text-xl"
              style={{ animationDelay: "120ms" }}
            >
              {profile.role}
            </TextEffect>

            <p
              className="rise mt-4 max-w-xl text-pretty text-[0.98rem] leading-relaxed text-mute md:text-base"
              style={{ animationDelay: "180ms" }}
            >
              <TextEffect
                as="span"
                per="word"
                preset="fade-in-blur"
                speedReveal={1.1}
                speedSegment={0.3}
              >
                {"1st-year CSE student at Government Engineering College, Ramanagara and"}
              </TextEffect>{" "}
              <TextEffect
                as="span"
                per="word"
                preset="fade-in-blur"
                speedReveal={1.1}
                speedSegment={0.3}
                delay={0.65}
                className="text-white"
              >
                Google Student Ambassador
              </TextEffect>
              <TextEffect
                as="span"
                per="word"
                preset="fade-in-blur"
                speedReveal={1.1}
                speedSegment={0.3}
                delay={0.78}
              >
                {". I architect real-time cloud web apps, fine-tune multimodal AI models, and build custom embedded hardware."}
              </TextEffect>
            </p>

            <div
              className="rise mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <a href="#projects" className="btn btn-primary">
                View projects
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-2">
                {socials.map((social) => {
                  const Icon = social.icon;
                  const external = social.href.startsWith("http");
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      title={social.label}
                      className="icon-btn"
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {Icon ? (
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <AmkaLogo compact />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            className="rise space-y-3 min-[900px]:pt-1"
            style={{ animationDelay: "260ms" }}
          >
            <div className="card">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
                  <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
                  <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
                </div>
                <span className="font-mono text-[0.6rem] text-mute">shashank@amka ~ zsh</span>
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-accent/80">
                  live
                </span>
              </div>
              <div className="overflow-x-auto px-4 py-4 font-mono text-[0.72rem] leading-[1.85] text-[#c3c9d1]">
                <p>
                  <span className="text-mute">$</span> whoami
                </p>
                <p className="pl-3 text-white">shashank — builder, student, founder</p>
                <p className="mt-2">
                  <span className="text-mute">$</span> cat focus.txt
                </p>
                <p className="pl-3">
                  cloud apps <span className="text-accent">·</span> vision models{" "}
                  <span className="text-accent">·</span> embedded
                </p>
                <p className="mt-2">
                  <span className="text-mute">$</span> status --now
                </p>
                <p className="pl-3 text-[#d9fa86]">
                  shipping amka <span className="caret ml-0.5" aria-hidden="true" />
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={profile.product}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover group p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-mute">
                    Now shipping
                  </span>
                  <ArrowUpRight
                    className="arrow-shift h-4 w-4 text-mute transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <AmkaLogo className="mt-3" />
                <p className="mt-1 text-xs leading-relaxed text-mute">
                  Real-time campus notice infrastructure.
                </p>
              </a>

              <div className="card p-4">
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-mute">
                  Ambassador
                </span>
                <p className="mt-3 text-base font-semibold tracking-tight">Google</p>
                <p className="mt-1 text-xs leading-relaxed text-mute">
                  Student Ambassador, class of 2026.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 min-[900px]:grid-cols-4">
          {heroHighlights.map((item, index) => (
            <div
              key={item.label}
              className="rise flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5"
              style={{ animationDelay: `${320 + index * 60}ms` }}
            >
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[0.03] font-mono text-[0.58rem] text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-[0.8rem] font-medium leading-snug">{item.label}</p>
                <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-mute">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
