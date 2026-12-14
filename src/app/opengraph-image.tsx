import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generated once at build time (static export); the portrait is read from /public.
const portrait = readFile(join(process.cwd(), "public", "vivek-sharma.jpeg")).then(
  (buf) => `data:image/jpeg;base64,${buf.toString("base64")}`,
);

export default async function OpengraphImage() {
  const photo = await portrait;
  const grid = "rgba(134,168,203,0.10)";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#12110f",
          color: "#ede8df",
          backgroundImage: `linear-gradient(${grid} 1px, transparent 1px), linear-gradient(90deg, ${grid} 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingRight: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: 3, color: "#958e82" }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#ff5a36" }} />
            PUNE, INDIA · OPEN TO ROLES
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 104, lineHeight: 1, letterSpacing: -3, fontWeight: 700 }}>{site.name}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 22, fontSize: 30, color: "#ff6a48", letterSpacing: 2 }}>
              <div style={{ width: 48, height: 2, background: "#ff6a48" }} />
              FULL STACK &amp; AI ENGINEER
            </div>
            <div style={{ marginTop: 30, fontSize: 32, lineHeight: 1.3, color: "#bdb6aa", maxWidth: 640 }}>{site.positioning}</div>
          </div>
          <div style={{ display: "flex", gap: 28, fontSize: 22, color: "#86a8cb" }}>
            <span>Python · FastAPI</span>
            <span>Next.js · React</span>
            <span>LLMs · RAG · Agents</span>
          </div>
        </div>
        <div style={{ display: "flex", padding: 14, background: "#f1ede5", transform: "rotate(1deg)", alignSelf: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} width={330} height={412} alt="" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
        </div>
      </div>
    ),
    size,
  );
}
