import { ImageResponse } from "next/og";
import { colors, loadSansFonts, Monogram } from "@/lib/brand-image";
import { site } from "@/lib/site";

export const alt = `${site.name}: Technology consulting, intelligent automation, and digital innovation.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fonts = await loadSansFonts();

const card = (background: string, rotate: number, top: number) => ({
  position: "absolute" as const,
  top,
  width: 150,
  height: 190,
  borderRadius: 20,
  background,
  border: "1px solid rgba(28,28,26,0.08)",
  transform: `rotate(${rotate}deg)`,
});

export default function OpenGraphImage() {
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
          background: colors.canvas,
          backgroundImage: "radial-gradient(circle at center, rgba(28,28,26,0.13) 1.5px, transparent 2px)",
          backgroundSize: "24px 24px",
          color: colors.ink,
          fontFamily: "Roboto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600, letterSpacing: -0.6 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 52, height: 52, borderRadius: 13, background: colors.ink }}>
            <Monogram size={24} color={colors.canvas} />
          </div>
          {site.name}
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 68, fontWeight: 600, lineHeight: 1, letterSpacing: -2.8, maxWidth: 800 }}>
          Technology consulting. Intelligent automation. Digital innovation.
        </div>

        <div style={{ position: "absolute", right: 90, top: 190, width: 330, height: 260, display: "flex" }}>
          <div style={{ ...card(colors.butter, -7, 20), left: 0 }} />
          <div style={{ ...card(colors.peach, 3, 50), left: 95 }} />
          <div style={{ ...card(colors.mint, -2, 30), left: 185 }} />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
