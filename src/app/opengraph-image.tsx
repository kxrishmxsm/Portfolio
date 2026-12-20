import { ImageResponse } from "next/og";

export const alt = "Karishma S M — AI applications, agentic workflows, and backend engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 82, background: "linear-gradient(135deg, #050816, #131738 55%, #142d43)", color: "#f2f5ff" }}>
      <div style={{ display: "flex", color: "#a8edff", fontSize: 23, letterSpacing: 6 }}>ENGINEERING PORTFOLIO • BENGALURU</div>
      <div style={{ display: "flex", fontSize: 108, fontWeight: 800, margin: "24px 0" }}>Karishma S M</div>
      <div style={{ display: "flex", color: "#ced4ff", fontSize: 39 }}>AI applications · Agentic workflows · Backend systems</div>
      <div style={{ display: "flex", width: 240, height: 5, marginTop: 46, background: "linear-gradient(90deg, #85f5fd, #aa8dff)" }} />
    </div>,
    size,
  );
}
