import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/data/site";

export const alt = "Henry Ezeigwe, Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview shown when a link to the site is shared */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "rgb(234, 234, 234)",
        color: "#1f1f1f",
      }}
    >
      <div style={{ fontSize: 84, lineHeight: 1.1 }}>{SITE_NAME}</div>
      <div style={{ fontSize: 48, marginTop: 16, color: "#00756d" }}>
        Software Developer
      </div>
      <div
        style={{
          width: 160,
          height: 8,
          margin: "48px 0",
          background: "#00a79c",
        }}
      />
      <div style={{ fontSize: 36 }}>Web apps in front, solid data behind</div>
    </div>,
    size,
  );
}
