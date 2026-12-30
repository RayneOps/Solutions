import { ImageResponse } from "next/og";

export const alt = "RayneOps — UAE Real Estate Research Initiative";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#101a2c", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, letterSpacing: 6 }}>
          <div style={{ display: "flex", width: 52, height: 52, border: "2px solid #b99a63", color: "#b99a63", alignItems: "center", justifyContent: "center", fontSize: 34 }}>R</div>
          RAYNEOPS
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, lineHeight: 1, display: "flex" }}>Real estate.</div>
          <div style={{ fontSize: 112, lineHeight: 1.05, color: "#d6bd91", fontStyle: "italic", display: "flex" }}>Reimagined.</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: "#b99a63" }}>
          AN INDEPENDENT UAE REAL ESTATE RESEARCH INITIATIVE
        </div>
      </div>
    ),
    size,
  );
}
