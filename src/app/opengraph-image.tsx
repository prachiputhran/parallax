import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "PARALLAX — Prachi Puthran, Applied AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", color: "#f4f1ff", background: "radial-gradient(circle at 76% 48%, #35275d 0%, #11101c 35%, #07070b 72%)", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 24, letterSpacing: 8, color: "#c9baff" }}><span style={{ fontSize: 42, fontWeight: 700 }}>P<span style={{ color: "#80e8ff" }}>.</span></span> PARALLAX</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 760 }}>
          <div style={{ fontSize: 20, letterSpacing: 5, color: "#80e8ff" }}>APPLIED AI ENGINEER</div>
          <div style={{ fontSize: 76, lineHeight: 1.02, fontWeight: 600, letterSpacing: -4 }}>A different<br/><span style={{ color: "#b8a1ff" }}>perspective.</span></div>
          <div style={{ fontSize: 25, color: "#b8b1c8" }}>Prachi Puthran · AI, research & intelligent systems</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, letterSpacing: 3, color: "#898199" }}><span>SEE · EXPLAIN · REASON · BUILD</span><span>PARALLAX</span></div>
        <div style={{ position: "absolute", right: 90, top: 155, width: 280, height: 280, borderRadius: 200, background: "radial-gradient(circle at 32% 27%, #f1eaff, #a58aff 12%, #45316f 42%, #100e1b 72%)", boxShadow: "0 0 90px #9878ff88", border: "1px solid #c9baff88" }} />
        <div style={{ position: "absolute", right: 55, top: 225, width: 350, height: 130, border: "1px solid #80e8ff88", borderRadius: "50%", transform: "rotate(-28deg)" }} />
      </div>
    ),
    { ...size }
  );
}