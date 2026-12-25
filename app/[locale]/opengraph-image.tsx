import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Mostafa Jawash — Software Engineer | Full-Stack Developer | DevOps";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// One English social card is shared by both languages (the default OG font has no Arabic glyphs).
export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/profile.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const tags = ["Python", "FastAPI", "Next.js", "Flutter", "Docker", "Kubernetes"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 80px",
          background: "radial-gradient(circle at 85% 10%, rgba(34,211,238,0.25), transparent 50%), #060a13",
          color: "#e6edf7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 28, color: "#22d3ee", fontWeight: 600 }}>Portfolio</div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800, marginTop: 12, lineHeight: 1.05 }}>
            Mostafa Jawash
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#9aa8bc", marginTop: 20 }}>
            Software Engineer · Full-Stack Developer · DevOps
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 40 }}>
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  fontSize: 22,
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid rgba(34,211,238,0.4)",
                  color: "#67e8f9",
                  background: "rgba(34,211,238,0.08)",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          width={340}
          height={340}
          style={{ borderRadius: 999, border: "6px solid #22d3ee", objectFit: "cover" }}
        />
      </div>
    ),
    size,
  );
}
