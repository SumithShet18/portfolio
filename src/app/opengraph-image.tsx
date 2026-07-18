import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Sumith S Shet — AI/ML Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(145deg, #0a0a0f 0%, #12121a 50%, #0c1520 100%)",
          padding: "64px 72px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "rgba(0,255,136,0.15)",
              border: "1px solid rgba(0,255,136,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#00ff88",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div style={{ color: "#8a8f9c", fontSize: 22 }}>sumithsshet.dev</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              color: "#e8e8ed",
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            Sumith S Shet
          </div>
          <div style={{ color: "#00ff88", fontSize: 28, fontWeight: 600 }}>
            AI/ML Engineer
          </div>
          <div
            style={{
              color: "#8a8f9c",
              fontSize: 24,
              maxWidth: 900,
              lineHeight: 1.4,
            }}
          >
            Multimodal models · Computer vision · Production ML systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#6b7280",
            fontSize: 20,
          }}
        >
          <span>RVCE Bengaluru · Open to opportunities</span>
          <span style={{ color: "#00d4ff" }}>Portfolio</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
