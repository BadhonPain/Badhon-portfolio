import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0B0D10",
        color: "#F4F7FA",
        fontFamily: "Arial, sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 14,
          border: "2px solid #252D37",
          borderRadius: 36,
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 2,
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -4,
        }}
      >
        <span style={{ color: "#F4F7FA" }}>B</span>
        <span style={{ color: "#67E8A5" }}>P</span>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 40,
          width: 64,
          height: 5,
          borderRadius: 999,
          backgroundColor: "#67E8A5",
        }}
      />
    </div>,
    {
      ...size,
    },
  );
}
