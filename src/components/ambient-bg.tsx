"use client";

export function AmbientBg() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Mesh glows */}
      <div className="mesh-bg absolute inset-0" />

      {/* Floating orbs */}
      <div
        className="float-orb absolute -left-[10%] top-[10%] h-[480px] w-[480px] rounded-full opacity-40 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,136,0.16) 0%, transparent 70%)",
        }}
      />
      <div
        className="float-orb absolute -right-[5%] top-[40%] h-[420px] w-[420px] rounded-full opacity-40 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,212,255,0.14) 0%, transparent 70%)",
          animationDelay: "-6s",
        }}
      />
      <div
        className="float-orb absolute bottom-[5%] left-[30%] h-[360px] w-[360px] rounded-full opacity-30 blur-[90px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,0,170,0.1) 0%, transparent 70%)",
          animationDelay: "-12s",
        }}
      />

      {/* Perspective grid (hero-ish) */}
      <div className="grid-bg absolute inset-0 opacity-60" />

      {/* Soft vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 40%, transparent 30%, rgba(3,3,10,0.85) 100%)",
        }}
      />

      {/* Top edge glow line */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
    </div>
  );
}
