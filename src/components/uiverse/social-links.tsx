import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons = {
  github: (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.58.24 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.42.36.79 1.08.79 2.18 0 1.57-.01 2.84-.01 3.23 0 .31.21.67.8.56A10.53 10.53 0 0 0 23.5 12C23.5 5.74 18.27.5 12 .5Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.23 0Z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z" />
    </svg>
  ),
};

type Props = {
  className?: string;
  size?: "md" | "lg";
};

/** Uiverse-style social buttons with hover tooltips */
export function UvSocialLinks({ className, size = "md" }: Props) {
  const links = [
    { network: "github" as const, href: site.github, label: "GitHub" },
    { network: "linkedin" as const, href: site.linkedin, label: "LinkedIn" },
    { network: "email" as const, href: site.gmailUrl, label: "Email" },
  ];

  return (
    <div className={cn("uv-social-row", className)}>
      {links.map((l) => (
        <a
          key={l.network}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("uv-social", size === "lg" && "!h-12 !w-12")}
          data-network={l.network}
          aria-label={l.label}
        >
          <span className="uv-tip">{l.label}</span>
          {icons[l.network]}
        </a>
      ))}
    </div>
  );
}
