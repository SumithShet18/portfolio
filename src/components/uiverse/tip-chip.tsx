import { cn } from "@/lib/utils";

/** Chip with Uiverse-style hover tooltip */
export function UvTipChip({
  label,
  tip,
  className,
}: {
  label: string;
  tip?: string;
  className?: string;
}) {
  return (
    <span className={cn("uv-tip-chip chip", className)} tabIndex={0}>
      {label}
      {tip && <span className="uv-tip-bubble">{tip}</span>}
    </span>
  );
}
