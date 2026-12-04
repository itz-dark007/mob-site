"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import anchorLogo from "@/assets/SK.jpeg";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const [indicator, setIndicator] = useState({ x: 0, y: 0, width: 0, height: 0, visible: false });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", ...navLinks.map((link) => link.id), "community"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = visible.target.id;
        setActive(id === "top" ? "" : id === "community" ? "awards" : id);
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: [0, 0.2, 0.6, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !active) {
      setIndicator((current) => ({ ...current, visible: false }));
      return;
    }

    const updateIndicator = () => {
      const link = nav.querySelector<HTMLAnchorElement>('[aria-current="location"]');
      if (!link) return;
      const navRect = nav.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      setIndicator({
        x: linkRect.left - navRect.left,
        y: linkRect.top - navRect.top,
        width: linkRect.width,
        height: linkRect.height,
        visible: true,
      });
    };

    updateIndicator();
    const resizeObserver = new ResizeObserver(updateIndicator);
    resizeObserver.observe(nav);
    window.addEventListener("resize", updateIndicator, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateIndicator);
    };
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`site-nav-glass fixed inset-x-0 top-0 z-50 ${
        scrolled || open ? "site-nav-glass-active" : ""
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-white/[0.04] transition-colors group-hover:border-accent/40">
            <Image
              src={anchorLogo}
              alt=""
              width={28}
              height={28}
              sizes="28px"
              className="h-7 w-7 rounded-sm object-cover"
            />
            <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </span>
          <span className="sr-only sm:hidden">Shashank Kumar</span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-[0.82rem] font-semibold tracking-tight">Shashank Kumar</span>
            <span aria-hidden="true" className="mt-1 whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.16em] text-mute">
              Full-stack · AI/ML
            </span>
          </span>
        </a>

        <nav ref={navRef} className="relative hidden items-center gap-1 min-[900px]:flex" aria-label="Primary">
          <span
            aria-hidden="true"
            className="nav-glass-indicator nav-glass-active-item"
            style={{
              width: `${indicator.width}px`,
              height: `${indicator.height}px`,
              opacity: indicator.visible ? 1 : 0,
              transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
            }}
          />
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative z-10 rounded-full px-3 py-1.5 text-[0.8rem] transition-colors ${
                  isActive ? "text-white" : "text-mute hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="btn btn-primary hidden whitespace-nowrap px-3.5 py-2 text-[0.8rem] sm:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="icon-btn min-[900px]:hidden"
          >
            {open ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-white/[0.07] transition-[max-height,opacity] duration-300 min-[900px]:hidden ${
          open ? "max-h-[26rem] border-t opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="wrap flex flex-col gap-1 py-4" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                active === link.id ? "bg-white/[0.06] text-white" : "text-mute hover:text-white"
              }`}
            >
              {link.label}
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  active === link.id ? "bg-accent" : "bg-white/15"
                }`}
                aria-hidden="true"
              />
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-between rounded-lg border border-white/10 px-3 py-2.5 text-sm"
          >
            {profile.email}
            <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
