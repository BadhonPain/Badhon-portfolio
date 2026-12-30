import { ImageResponse } from "next/og";

export const alt = "Badhon Pain — Software Engineer & BUET CSE Undergraduate";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#0B0D10",
        color: "#F4F7FA",
        padding: "64px",
        fontFamily: "Arial, sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, #252D37 1px, transparent 1px), linear-gradient(to bottom, #252D37 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          opacity: 0.35,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 420,
          height: 420,
          background:
            "radial-gradient(circle at top right, rgba(103,232,165,0.22), transparent 65%)",
        }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: 999,
            backgroundColor: "#67E8A5",
          }}
        />
        <div
          style={{
            fontSize: 24,
            color: "#929BA8",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Portfolio
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: 78,
            lineHeight: 1.05,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          Badhon Pain
        </div>
        <div
          style={{
            fontSize: 34,
            lineHeight: 1.3,
            color: "#929BA8",
            maxWidth: 900,
          }}
        >
          Software Engineer &amp; BUET CSE Undergraduate
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #252D37",
          paddingTop: 24,
        }}
      >
        <div style={{ fontSize: 24, color: "#F4F7FA" }}>
          Projects, journey, and engineering interests
        </div>
        <div style={{ fontSize: 24, color: "#67E8A5" }}>BUET CSE</div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
