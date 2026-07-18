import Link from "next/link";
import { cn } from "@/lib/utils";

const Arrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
  </svg>
);

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
};

/** Uiverse: gharsh11032000 arrow pill button */
export function UvArrowButton({ href, children, className, external }: Props) {
  const classes = cn("uv-arrow-btn", className);
  const inner = (
    <>
      <Arrow className="uv-arr-2" />
      <span className="uv-text">{children}</span>
      <span className="uv-circle" />
      <Arrow className="uv-arr-1" />
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
