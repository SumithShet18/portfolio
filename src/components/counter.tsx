"use client";

import { useEffect, useRef, useState } from "react";

export function Counter({ value }: { value: string }) {
  const num = parseInt(value.replace(/[^0-9.]/g, ""), 10);
  const suffix = value.replace(/[0-9.]/g, "");
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    if (!ref.current || done.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !done.current) {
          done.current = true;
          const target = isNaN(num) ? 0 : num;
          let start = 0;
          const dur = 1200;
          const step = Math.max(1, Math.floor(target / 30));
          const interval = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(start);
            }
          }, dur / 30);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [num]);

  if (isNaN(num)) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}
