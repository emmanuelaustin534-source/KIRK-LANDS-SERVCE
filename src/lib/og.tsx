import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/*
  Open Graph images are rendered outside the browser, so they cannot read the CSS variables.
  These two values mirror --color-navy-800 and --color-accent in globals.css.
  If you ever change the brand colours there, change them here as well.
*/
const NAVY = "#0a2647";
const DEEP = "#0b3a7a";
const ORANGE = "#ff7a00";

/** Builds a branded 1200x630 share image. */
export function renderOg(title: string, subtitle: string): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "white",
          background: `linear-gradient(135deg, ${NAVY} 0%, ${DEEP} 100%)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 18, height: 18, borderRadius: 18, background: ORANGE }} />
          Kirkland JP Services
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>{title}</div>
          <div style={{ marginTop: 24, fontSize: 34, color: "#cfe0ff" }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", height: 8, width: 220, borderRadius: 8, background: ORANGE }} />
      </div>
    ),
    ogSize,
  );
}
