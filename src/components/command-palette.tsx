"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { projects } from "@/lib/projects";

const staticCommands = [
  { href: "/", label: "Home", keywords: "index start" },
  {
    href: "/projects",
    label: "Projects",
    keywords: "work case studies portfolio github",
  },
  {
    href: "/about",
    label: "About",
    keywords: "bio background skills experience",
  },
  {
    href: "/resume",
    label: "Resume",
    keywords: "cv experience education skills download pdf",
  },
  { href: "/contact", label: "Contact", keywords: "email reach out hire" },
];

const projectCommands = projects.map((p) => ({
  href: `/projects/${p.slug}`,
  label: `Project: ${p.title}`,
  keywords: `${p.slug} ${p.domain} ${p.stack.join(" ")}`.toLowerCase(),
}));

const commands = [...staticCommands, ...projectCommands];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const filtered = query
    ? commands.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.keywords.includes(query.toLowerCase()),
      )
    : commands;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const navigate = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (prev) =>
          (prev - 1 + Math.max(filtered.length, 1)) %
          Math.max(filtered.length, 1),
      );
    }
    if (e.key === "Enter" && filtered[activeIndex]) {
      navigate(filtered[activeIndex].href);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]"
      onClick={() => setOpen(false)}
    >
      <div className="absolute inset-0 bg-background/70 backdrop-blur-md" />
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-xl border border-white/[0.1] bg-surface-2/95 shadow-[0_0_80px_-20px_rgba(0,255,136,0.25)] backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
        <div className="flex items-center border-b border-white/[0.08] px-4">
          <svg
            className="mr-3 h-4 w-4 shrink-0 text-accent"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Jump to page or project…"
            className="flex-1 bg-transparent py-4 font-mono text-sm text-foreground placeholder-muted/60 outline-none"
          />
          <kbd className="eyebrow rounded border border-white/10 px-1.5 py-0.5 text-muted">
            ESC
          </kbd>
        </div>
        <div className="max-h-72 overflow-y-auto py-2">
          {filtered.length === 0 && (
            <p className="px-4 py-8 text-center font-mono text-xs text-muted">
              No results for &ldquo;{query}&rdquo;
            </p>
          )}
          {filtered.map((cmd, i) => (
            <button
              key={cmd.href}
              onClick={() => navigate(cmd.href)}
              onMouseEnter={() => setActiveIndex(i)}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left font-mono text-xs transition-colors ${
                i === activeIndex
                  ? "bg-accent/10 text-accent"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <span className="flex-1">{cmd.label}</span>
              <span className="eyebrow text-muted/40">{cmd.href}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 border-t border-white/[0.08] px-4 py-2.5">
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted/50">
            <kbd className="rounded border border-white/10 px-1">↑↓</kbd> Navigate
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted/50">
            <kbd className="rounded border border-white/10 px-1">↵</kbd> Open
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted/50">
            <kbd className="rounded border border-white/10 px-1">Esc</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
}
