"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import anchorLogo from "@/assets/SK.jpeg";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const themeButtonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [indicator, setIndicator] = useState({ x: 0, y: 0, width: 0, height: 0, visible: false });

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 10);
      const root = document.documentElement;
      const maxScroll = root.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      const bar = progressRef.current;
      if (!bar) return;
      bar.style.setProperty("--scroll-progress", String(progress));
      bar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    const resizeObserver = new ResizeObserver(updateScroll);
    resizeObserver.observe(document.documentElement);
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("portfolio-theme");
    } catch {
      // Keep the default theme if storage is unavailable.
    }

    const initial = saved === "light" || document.documentElement.dataset.theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = initial;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", initial === "light" ? "#f4f6f8" : "#08090a");
    setTheme(initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const buttonRect = themeButtonRef.current?.getBoundingClientRect();
    const viewport = window.visualViewport;
    const layoutWidth = root.clientWidth || window.innerWidth;
    const layoutHeight = root.clientHeight || window.innerHeight;
    const originX = buttonRect
      ? buttonRect.left + buttonRect.width / 2 + (viewport?.offsetLeft ?? 0)
      : layoutWidth / 2;
    const originY = buttonRect
      ? buttonRect.top + buttonRect.height / 2 + (viewport?.offsetTop ?? 0)
      : layoutHeight / 2;
    root.style.setProperty("--theme-origin-x", `${((originX / layoutWidth) * 100).toFixed(3)}%`);
    root.style.setProperty("--theme-origin-y", `${((originY / layoutHeight) * 100).toFixed(3)}%`);

    const applyTheme = () => {
      root.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#f4f6f8" : "#08090a");
      try {
        window.localStorage.setItem("portfolio-theme", next);
      } catch {
        // Theme still changes for this session if storage is unavailable.
      }
      setTheme(next);
    };

    const viewTransitionDocument = document as Document & {
      startViewTransition?: (update: () => void) => { finished: Promise<void> };
    };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (viewTransitionDocument.startViewTransition && !reducedMotion) {
      const direction = next === "light" ? "to-light" : "to-dark";
      root.dataset.themeTransition = direction;
      try {
        const transition = viewTransitionDocument.startViewTransition(() => flushSync(applyTheme));
        const clearDirection = () => {
          if (root.dataset.themeTransition === direction) delete root.dataset.themeTransition;
        };
        void transition.finished.then(clearDirection, clearDirection);
      } catch {
        delete root.dataset.themeTransition;
        applyTheme();
      }
    } else {
      applyTheme();
    }
  };

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>(".card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--glass-pointer-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--glass-pointer-y", `${event.clientY - rect.top}px`);
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => document.removeEventListener("pointermove", onPointerMove);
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
    <>
      <div
        ref={progressRef}
        className="scroll-progress"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
      />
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

        <nav ref={navRef} className="nav-links relative hidden items-center gap-1 min-[900px]:flex" aria-label="Primary">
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
                  isActive ? "text-accent" : "text-mute hover:text-accent"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            ref={themeButtonRef}
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            aria-pressed={theme === "light"}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="theme-toggle icon-btn"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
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
                active === link.id ? "bg-white/[0.06] text-accent" : "text-mute hover:text-accent"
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
    </>
  );
}
