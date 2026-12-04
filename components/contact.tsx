import { ArrowUpRight, MapPin } from "lucide-react";
import { AmkaLogo } from "@/components/amka-logo";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";
import { profile } from "@/lib/data";

const channels = [
  { href: profile.github, label: "GitHub", handle: "@itz-dark007", icon: GithubIcon },
  {
    href: profile.linkedin,
    label: "LinkedIn",
    handle: "itz-dark007",
    icon: LinkedinIcon,
  },
  { href: profile.product, label: "Amka", handle: profile.productLabel, icon: null },
];

export function Contact() {
  return (
    <section id="contact" className="border-t border-white/[0.06] py-20 md:py-28">
      <div className="wrap">
        <Reveal>
          <div className="card relative overflow-hidden p-6 md:p-12">
            <div
              className="pointer-events-none absolute -left-28 -top-36 h-80 w-80 rounded-full bg-accent/[0.13] blur-[90px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-44 right-0 h-80 w-80 rounded-full bg-[#5e9cff]/[0.08] blur-[90px]"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[0.7rem] text-accent">07</span>
                <span className="h-px w-8 bg-white/20" aria-hidden="true" />
                <span className="eyebrow">Contact</span>
              </div>

              <h2 className="mt-6 max-w-2xl text-balance text-3xl font-semibold tracking-[-0.035em] md:text-5xl md:leading-[1.02]">
                Let&apos;s build something worth shipping.
              </h2>

              <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-mute md:text-base">
                Always down to chat about projects, hackathons, or builds.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <CopyEmail email={profile.email} label="Copy email" />
                <a href={`mailto:${profile.email}`} className="btn btn-ghost">
                  {profile.email}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-10 grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-white/20 hover:bg-white/[0.04]"
                    >
                      <span className="flex items-center gap-3">
                        {Icon ? (
                          <Icon className="h-4 w-4 text-mute transition-colors group-hover:text-accent" aria-hidden="true" />
                        ) : (
                          <AmkaLogo compact />
                        )}
                        <span>
                          <span className="block text-[0.82rem] font-medium">{channel.label}</span>
                          <span className="mt-0.5 block font-mono text-[0.58rem] text-mute">
                            {channel.handle}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="arrow-shift h-4 w-4 text-mute transition-colors group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.6rem] text-mute">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  Karnataka, India · IST
                </span>
                <span className="hidden h-3 w-px bg-white/10 sm:block" aria-hidden="true" />
                <span className="break-all">Alt: {profile.emailAlt}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
