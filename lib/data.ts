export type ProjectCategory = "Full-Stack" | "AI/ML" | "Hardware" | "Games";

export const profile = {
  name: "Shashank Kumar",
  firstName: "Shashank",
  role: "Full-Stack Builder, AI/ML Developer & Student Founder",
  location: "Karnataka, India",
  timezone: "IST · UTC+5:30",
  email: "shashank@amkaboard.in",
  emailAlt: "shashankk421407ilp@gmail.com",
  github: "https://github.com/itz-dark007",
  linkedin: "https://www.linkedin.com/in/itz-dark007",
  product: "https://amkaboard.in",
  productLabel: "amkaboard.in",
};

export const navLinks = [
  { label: "About", href: "#about", id: "about" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Awards & Community", href: "#awards", id: "awards" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const heroHighlights = [
  { label: "Founder @ Amka", detail: "amkaboard.in" },
  { label: "Google Student Ambassador", detail: "Class of 2026" },
  { label: "1st Prize — Hacktoberfest", detail: "Hack Day Tumkur" },
  { label: "Hack Club & GDG", detail: "Builder communities" },
] as const;

export const skillGroups = [
  {
    title: "Frontend",
    icon: "code" as const,
    items: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Cloud & Backend",
    icon: "cloud" as const,
    items: [
      "Firebase Auth",
      "Cloud Firestore",
      "Cloud Storage",
      "Vercel",
      "REST APIs",
      "RBAC",
      "CI/CD",
      "Git & GitHub",
    ],
  },
  {
    title: "AI & ML",
    icon: "brain" as const,
    items: [
      "Python",
      "Gemma 4",
      "Unsloth (FastVisionModel)",
      "VLM Fine-Tuning",
      "Hugging Face Datasets",
      "Structured JSON Extraction",
    ],
  },
  {
    title: "Hardware & Prototyping",
    icon: "cpu" as const,
    items: [
      "Raspberry Pi Pico W",
      "MicroPython",
      "Arduino Uno",
      "NFC Hardware Prototyping",
    ],
  },
];

export const experience = [
  {
    role: "Founder & Lead Developer",
    company: "Amka",
    companyHref: profile.product,
    period: "Mar 2024 — Present",
    location: "Karnataka, India",
    current: true,
    summary:
      "Cloud-native, real-time institutional notice infrastructure replacing static physical notice boards across campuses.",
    bullets: [
      "Sole developer and founder of a cloud-native, real-time institutional digital notice board platform replacing static physical notice boards across campuses.",
      "Engineered a responsive, mobile-first Next.js and Tailwind CSS frontend paired with Cloud Firestore real-time snapshot listeners for sub-second notice delivery.",
      "Implemented multi-tier Role-Based Access Control (RBAC) via Firebase Authentication and Firestore security rules to secure administrative publishing and submission approval workflows.",
      "Deployed on Vercel with custom domain routing and automated CI/CD. Won 1st Prize at Aloysian Fest IT Expo 2025 and 1st Runner-Up at Synergia '25 (SSTH).",
    ],
    tags: ["Next.js", "Firebase", "Firestore", "RBAC", "Vercel"],
  },
  {
    role: "Freelance Web Developer",
    company: "Sinewy Electrical Solutions",
    companyHref: null,
    period: "Mar 2026 — May 2026",
    location: "Remote",
    current: false,
    summary:
      "End-to-end client engagement: responsive website, brand identity, and performance-focused delivery.",
    bullets: [
      "Managed a 2–3 month end-to-end client engagement, designing and delivering a responsive website and custom brand logo.",
      "Built modular UI components and optimized assets for cross-browser compatibility and fast load times.",
    ],
    tags: ["Web Design", "Branding", "Responsive UI", "Performance"],
  },
];

export const projectFilters = [
  "All",
  "Full-Stack",
  "AI/ML",
  "Hardware",
  "Games",
] as const;

export type Filter = (typeof projectFilters)[number];

export const projects: Array<{
  id: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  stack: string[];
  href?: string;
  year: string;
  metric?: string;
}> = [
  {
    id: "amka",
    title: "Amka",
    category: "Full-Stack",
    tagline: "Real-time institutional notice infrastructure",
    description:
      "A cloud-native replacement for physical campus notice boards. Admin and viewer/parent roles, visual notice placement, and an approval workflow — with notices delivered in under a second through Firestore snapshot listeners.",
    stack: ["Next.js", "Tailwind CSS", "Firebase Auth", "Cloud Firestore", "Vercel"],
    href: profile.product,
    year: "2024 — Present",
    metric: "Shipped · Live",
  },
  {
    id: "receipt-extraction",
    title: "Multimodal Receipt Extraction",
    category: "AI/ML",
    tagline: "Fine-tuning Gemma 4 with Unsloth",
    description:
      "Built with Team SnakeByte for Hacktoberfest Hack Day Tumkur. Fine-tuned Gemma 4 E2B using Unsloth's FastVisionModel on the ICDAR 2019 SROIE dataset (626 train / 361 test receipt images) to extract structured JSON — company, date, address, total — with an end-to-end app and a comparative accuracy benchmark against the base model.",
    stack: ["Python", "Gemma 4", "Unsloth", "Hugging Face", "Computer Vision"],
    year: "Oct 2026",
    metric: "1st Prize · Advanced Track",
  },
  {
    id: "sprig-firmware",
    title: "Custom Sprig Handheld Firmware",
    category: "Hardware",
    tagline: "A handheld console, rebuilt from firmware up",
    description:
      "Assembled a Raspberry Pi Pico W handheld console and wrote custom MicroPython firmware featuring a Wi-Fi scanner, on-screen keyboard, local weather display, Snake, and two-player Pong.",
    stack: ["Raspberry Pi Pico W", "MicroPython", "Thonny IDE", "Embedded UI"],
    year: "2026",
    metric: "Custom firmware",
  },
  {
    id: "nfc-recycling",
    title: "NFC Recycling Reward Card",
    category: "Hardware",
    tagline: "Tap-to-reward sustainability prototype",
    description:
      "A functional tap-to-reward recycling prototype built with an NFC-enabled smartphone and an NFC reward card, exploring lightweight incentives for campus recycling without dedicated hardware.",
    stack: ["NFC Hardware", "Mobile Prototyping"],
    href: "https://nfc-recycling-reward.vercel.app",
    year: "2026",
    metric: "Working prototype",
  },
  {
    id: "kinetic-deflect",
    title: "Kinetic Deflect",
    category: "Games",
    tagline: "Arena survival under sprint constraints",
    description:
      "Browser-based arena survival game built under sprint constraints for the Hack Club Haven Bengaluru \"Bounce Back\" theme game jam at Polaris School of Technology.",
    stack: ["JavaScript", "HTML5 Canvas", "Game Physics"],
    year: "2026",
    metric: "Game jam build",
  },
  {
    id: "gravityshift",
    title: "GravityShift",
    category: "Games",
    tagline: "Indie browser game, published on itch.io",
    description:
      "Indie browser game created and published on itch.io for Hack Club's Daydream Bengaluru game jam at Scaler School of Technology.",
    stack: ["JavaScript", "Indie Game Dev", "itch.io"],
    year: "2026",
    metric: "Published",
  },
];

export const awards = [
  {
    year: "2026",
    date: "Oct 2026",
    title: "1st Prize — Advanced Track",
    org: "Hacktoberfest Hack Day Tumkur",
    detail:
      "Won ₹7,000 and an Arduino Uno with Team SnakeByte at SSIT (MLH × upGrad School of Technology) for fine-tuning Gemma 4 on receipt extraction.",
    highlight: true,
  },
  {
    year: "2025",
    date: "Aug 2025",
    title: "1st Prize — IT Expo",
    org: "Aloysian Fest",
    detail: "Awarded first place for a live demonstration of Amka.",
    highlight: true,
  },
  {
    year: "2025",
    date: "Nov 2025",
    title: "1st Runner-Up",
    org: "Synergia '25 · Sahyadri Science Talent Hunt",
    detail: "Top podium finish for Amka's architecture and institutional impact.",
    highlight: false,
  },
  {
    year: "2024",
    date: "Nov 2024",
    title: "Leadership Delegate",
    org: "Rotary Youth Leadership Awards (RYLA)",
    detail:
      "Selected for an intensive leadership and strategic problem-solving program.",
    highlight: false,
  },
];

export const community = [
  {
    title: "Google Student Ambassador",
    meta: "2026 · Semester 2",
    description:
      "Selected in my first year at GEC Ramanagara to lead Gemini product trials, study notebook walkthroughs, and campus tech content.",
    kind: "ambassador" as const,
  },
  {
    title: "Hack Club",
    meta: "Student maker & game jam builder",
    description:
      "Active across Haven Bengaluru, Daydream Bengaluru, Campfire, and Sprig — shipping games and hardware under real deadlines.",
    kind: "club" as const,
  },
  {
    title: "Google Developer Groups",
    meta: "Member since Jun 2024",
    description:
      "Part of GDG across DevFest Mangaluru, Build with AI, and cloud tracks — learning in public with the community.",
    kind: "club" as const,
  },
];

export const education = [
  {
    degree: "B.E. in Computer Science and Engineering",
    school: "Government Engineering College, Ramanagara",
    period: "2026 — 2030",
    note: "First-year CSE undergraduate",
  },
  {
    degree: "Pre-University Course — Science (PCMC)",
    school: "Rotary Pre-University College",
    period: "Completed May 2026",
    note: "Physics, Chemistry, Mathematics, Computer Science",
  },
];
