import { ImageResponse } from "next/og";

export const alt = "Dilshan — AI Infrastructure & Full-Stack Systems Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#111111",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          borderTop: "8px solid #ff8bd2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "2px solid #ffffff",
              padding: "8px 20px",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.14em",
            }}
          >
            DILSHAN
          </div>
          <div
            style={{
              backgroundColor: "#ff8bd2",
              color: "#000000",
              padding: "10px 24px",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            heydilshan.me
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            <div>Built with rigor.</div>
            <div>Designed for demanding scale.</div>
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#9da4ae",
              fontWeight: 500,
            }}
          >
            AI Infrastructure Engineer &bull; Distributed Systems &bull; Full-Stack Architecture
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            fontSize: 20,
            color: "#71717a",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
          }}
        >
          <span>RAG &amp; LLM Inference</span>
          <span>&bull;</span>
          <span>Kubernetes &amp; Cloud Infra</span>
          <span>&bull;</span>
          <span>Next.js &amp; FastAPI</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
