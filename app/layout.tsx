import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Shashank Kumar — 1st-year CSE student, full-stack developer, AI/ML builder, and Google Student Ambassador based in Karnataka, India.";

export const metadata: Metadata = {
  title: {
    default: "Shashank Kumar — Full-Stack Builder & AI/ML Developer",
    template: "%s | Shashank Kumar",
  },
  description,
  keywords: [
    "Shashank Kumar",
    "full-stack developer",
    "AI/ML developer",
    "Next.js developer",
    "Google Student Ambassador",
    "Karnataka",
    "Amka",
    "portfolio",
  ],
  authors: [{ name: "Shashank Kumar", url: "https://github.com/itz-dark007" }],
  creator: "Shashank Kumar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Shashank Kumar",
    title: "Shashank Kumar — Full-Stack Builder & AI/ML Developer",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Shashank Kumar — Full-Stack Builder & AI/ML Developer",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
              const theme = localStorage.getItem("portfolio-theme");
              if (theme === "light" || theme === "dark") {
                document.documentElement.dataset.theme = theme;
                const meta = document.querySelector('meta[name="theme-color"]');
                if (meta) meta.setAttribute("content", theme === "light" ? "#f4f6f8" : "#08090a");
              }
            } catch {}`,
          }}
        />
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
