"use client";

import { useRef, useState } from "react";

export function Spotlight({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (r) {
          setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
          setVisible(true);
        }
      }}
      onMouseLeave={() => setVisible(false)}
      className="group relative overflow-hidden rounded-xl"
    >
      {visible && (
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(320px circle at ${pos.x}px ${pos.y}px, rgba(0,255,136,0.12), rgba(0,212,255,0.05) 40%, transparent 70%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
