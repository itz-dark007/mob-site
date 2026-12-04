import { About } from "@/components/about";
import { Awards } from "@/components/awards";
import { Community } from "@/components/community";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { SiteNav } from "@/components/site-nav";
import { profile } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Full-Stack Developer & AI/ML Developer",
  description:
    "1st-year Computer Science undergraduate, full-stack developer, AI/ML builder, hardware tinkerer, and Google Student Ambassador.",
  url: profile.product,
  email: profile.email,
  sameAs: [profile.github, profile.linkedin],
  address: {
    "@type": "PostalAddress",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Government Engineering College, Ramanagara",
  },
  knowsAbout: [
    "Next.js",
    "React",
    "Tailwind CSS",
    "Firebase",
    "Cloud Firestore",
    "Python",
    "Machine Learning",
    "Computer Vision",
    "MicroPython",
    "Raspberry Pi Pico W",
  ],
};

export default function HomePage() {
  return (
    <>
      <div className="bg-blueprint" aria-hidden="true" />
      <div className="bg-aurora" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-ink"
      >
        Skip to content
      </a>

      <SiteNav />

      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Awards />
        <Community />
        <Education />
        <Contact />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
