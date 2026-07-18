"use client";

import { useCallback, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function ProjectFilter({
  domains,
  active,
  onChange,
}: {
  domains: string[];
  active: string;
  onChange: (domain: string) => void;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const param = searchParams.get("domain");
    if (param && domains.includes(param)) {
      onChange(param);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setDomain = useCallback(
    (d: string) => {
      onChange(d);
      const params = new URLSearchParams(searchParams.toString());
      if (d === "all") {
        params.delete("domain");
      } else {
        params.set("domain", d);
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [onChange, searchParams, router, pathname],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;
      const idx = parseInt(e.key, 10);
      if (idx >= 1 && idx <= domains.length) {
        setDomain(domains[idx - 1]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [domains, setDomain]);

  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter by domain"
    >
      <button
        onClick={() => setDomain("all")}
        className={cn(
          "chip transition-all",
          active === "all" ? "chip-active" : "hover:border-white/20 hover:text-foreground",
        )}
      >
        All
      </button>
      {domains.map((d) => (
        <button
          key={d}
          onClick={() => setDomain(d)}
          className={cn(
            "chip transition-all",
            active === d
              ? "chip-active"
              : "hover:border-white/20 hover:text-foreground",
          )}
        >
          {d}
        </button>
      ))}
    </div>
  );
}
