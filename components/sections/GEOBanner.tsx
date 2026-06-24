"use client";

import Link from "next/link";
import { FadeIn } from "@/components/ui";

export default function GEOBanner() {
  return (
    <section
      style={{
        background: "#060810",
        padding: "40px 24px",
        borderBottom: "1px solid #1C2235",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(79,110,247,0.08), rgba(34,201,160,0.05))",
              border: "1px solid rgba(79,110,247,0.20)",
              borderRadius: "14px",
              padding: "24px 32px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <div className="flex items-center gap-4">
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  background: "rgba(79,110,247,0.15)",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: "22px" }}>🧠</span>
              </div>
              <div>
                <p
                  style={{
                    color: "#F7F8FC",
                    fontSize: "15px",
                    fontWeight: 700,
                    marginBottom: "3px",
                  }}
                >
                  Now Offering: Generative Engine Optimization (GEO)
                </p>
                <p
                  style={{
                    color: "#8892A4",
                    fontSize: "13px",
                    lineHeight: 1.5,
                  }}
                >
                  Get your business cited by ChatGPT, Perplexity, Gemini, and
                  Copilot. AI search is the new frontier — be the answer it
                  recommends.
                </p>
              </div>
            </div>
            <Link
              href="/geo-optimization"
              style={{
                background: "#4F6EF7",
                color: "#fff",
                borderRadius: "8px",
                padding: "11px 22px",
                fontSize: "14px",
                fontWeight: 700,
                textDecoration: "none",
                display: "inline-block",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              Explore GEO →
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
