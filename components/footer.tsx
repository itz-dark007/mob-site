import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="wrap flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-mute">
          © {new Date().getFullYear()} {profile.name}.
        </p>
        <div className="flex items-center gap-5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-mute">
          <span className="hidden sm:inline">Karnataka, IN</span>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUp
              className="h-3 w-3 transition-transform group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
