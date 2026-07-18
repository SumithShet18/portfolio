import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
};

/** Uiverse: cssbuttons-io gradient-border fill button */
export function UvGradientButton({ href, children, className, external }: Props) {
  const classes = cn("uv-gradient-btn", className);
  const inner = <span>{children}</span>;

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
