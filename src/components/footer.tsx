"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { UvSocialLinks } from "@/components/uiverse";

const nav = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

const work = [
  { href: "/projects/cardioedge", label: "CardioEdge" },
  { href: "/projects/emotisense", label: "EmotiSense" },
  { href: "/projects/eipr-agent", label: "EIPR-Agent" },
  { href: "/projects", label: "All projects" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto border-t border-white/[0.08] bg-background/80">
      <div className="divider-glow absolute left-0 right-0 top-0" />

      <div className="mx-auto max-w-6xl px-6 pt-14 pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/12 ring-1 ring-accent/30 transition-shadow group-hover:shadow-[0_0_24px_-6px_rgba(0,255,136,0.45)]">
                <span className="font-display text-sm font-bold text-accent">
                  S
                </span>
              </span>
              <div>
                <p className="font-display text-sm font-semibold tracking-tight text-foreground">
                  {site.name}
                </p>
                <p className="font-mono text-[11px] text-muted">{site.role}</p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Final-year AI/ML engineer at RVCE, Bengaluru. Building multimodal
              systems, computer vision, and production ML — work that ships and
              holds under real constraints.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="uv-live-badge">
                <span className="uv-pulse" />
                Open to opportunities
              </div>
            </div>

            <div className="mt-6">
              <UvSocialLinks />
            </div>
          </div>

          {/* Site */}
          <div className="lg:col-span-2">
            <p className="eyebrow text-muted">Site</p>
            <ul className="mt-4 space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-sm text-muted transition-colors duration-200 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured work */}
          <div className="lg:col-span-2">
            <p className="eyebrow text-muted">Work</p>
            <ul className="mt-4 space-y-1">
              {work.map((item) => (
                <li key={item.href + item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-sm text-muted transition-colors duration-200 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <p className="eyebrow text-muted">Contact</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-muted/60">
                  Email
                </span>
                <a
                  href={site.gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-foreground transition-colors hover:text-accent"
                >
                  sumithshet45@gmail.com
                </a>
              </li>
              <li>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-muted/60">
                  Location
                </span>
                <span className="mt-1 block text-foreground">
                  Bengaluru, India
                </span>
              </li>
              <li>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-muted/60">
                  GitHub
                </span>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-foreground transition-colors hover:text-accent"
                >
                  @SumithShet18
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-white/[0.06] pt-6">
          <p className="text-xs text-muted/70">
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
