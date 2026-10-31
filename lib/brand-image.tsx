import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared helpers for generated images (Open Graph card, Apple touch icon).
export const colors = {
  canvas: "#faf8f4",
  paper: "#f1ece3",
  ink: "#1c1c1a",
  muted: "#5f5e58",
  butter: "#f7ecc4",
  peach: "#f8dcc8",
  mint: "#d7e8d0",
};

export async function loadSansFonts() {
  const dir = join(process.cwd(), "assets/fonts");
  const [regular, semibold] = await Promise.all([
    readFile(join(dir, "Roboto-Regular.woff")),
    readFile(join(dir, "Roboto-SemiBold.woff")),
  ]);
  return [
    { name: "Roboto", data: regular, style: "normal" as const, weight: 400 as const },
    { name: "Roboto", data: semibold, style: "normal" as const, weight: 600 as const },
  ];
}

/** The H monogram as flat blocks, sized to `size` px. */
export function Monogram({ size, color }: { size: number; color: string }) {
  const u = size / 100;
  const block = (left: number, top: number, width: number, height: number) => (
    <div
      style={{
        position: "absolute",
        left: left * u,
        top: top * u,
        width: width * u,
        height: height * u,
        background: color,
      }}
    />
  );
  return (
    <div style={{ display: "flex", position: "relative", width: size, height: size }}>
      {block(0, 0, 22, 100)}
      {block(78, 0, 22, 100)}
      {block(10, 41, 80, 18)}
    </div>
  );
}
