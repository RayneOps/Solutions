import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared 1200×630 Open Graph design: Obsidian field, R mark, a short workflow line. */
export function renderOgImage({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0B1020",
          backgroundImage:
            "linear-gradient(to right, rgba(246,248,252,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,248,252,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 64 64">
            <rect x="16" y="12" width="12" height="40" rx="3" fill="#F6F8FC" />
            <path
              fillRule="evenodd"
              fill="#F6F8FC"
              d="M16 12 H40 C46.6 12 52 17.4 52 24 C52 30.6 46.6 36 40 36 H24 V12 Z M28 19 H40 C42.76 19 45 21.24 45 24 C45 26.76 42.76 29 40 29 H28 Z"
            />
            <path d="M24 36 L34 36 L50 52 L38 52 Z" fill="#F6F8FC" />
            <circle cx="40" cy="24" r="4.5" fill="#23C8B5" />
          </svg>
          <span style={{ fontSize: 26, color: "#23C8B5", fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>{eyebrow}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 60, lineHeight: 1.12, color: "#F6F8FC", fontWeight: 600, maxWidth: 1020 }}>{title}</div>
          <div style={{ marginTop: 24, fontSize: 26, lineHeight: 1.4, color: "#8794AB", maxWidth: 960 }}>{description}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {["Trigger", "Process", "Review", "Outcome"].map((label, index) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  display: "flex",
                  padding: "8px 16px",
                  borderRadius: 10,
                  fontSize: 20,
                  color: index === 2 ? "#0B1020" : "#F6F8FC",
                  background: index === 2 ? "#23C8B5" : "rgba(246,248,252,0.08)",
                  border: "1px solid rgba(246,248,252,0.18)",
                }}
              >
                {label}
              </div>
              {index < 3 ? <div style={{ width: 40, height: 2, background: "rgba(246,248,252,0.3)" }} /> : null}
            </div>
          ))}
          <div style={{ marginLeft: "auto", fontSize: 22, color: "#8794AB" }}>solutions.rayneops.dev</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
