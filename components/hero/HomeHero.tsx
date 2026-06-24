"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AssessmentWidget from "@/components/sections/AssessmentWidget";

export default function HomeHero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: "#0A0E1A",
        position: "relative",
        overflow: "hidden",
        padding: "100px 24px 80px",
      }}
    >
      {/* Radial glows */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          backgroundImage:
            "radial-gradient(ellipse at 15% 50%, rgba(79,110,247,0.10) 0%, transparent 55%), radial-gradient(ellipse at 85% 15%, rgba(34,201,160,0.07) 0%, transparent 45%)",
        }}
      />
      {/* Grid */}
      <div
        className="grid-bg"
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
      />

      <div
        className="mx-auto w-full flex flex-wrap items-center gap-16"
        style={{ maxWidth: "1200px", position: "relative", zIndex: 1 }}
      >
        {/* Left: Copy */}
        <div
          style={{
            flex: "1 1 480px",
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(28px)",
            transition: "opacity 0.75s ease, transform 0.75s ease",
          }}
        >
          {/* Pill badge */}
          <div
            className="inline-flex items-center gap-2"
            style={{
              background: "rgba(79,110,247,0.10)",
              border: "1px solid rgba(79,110,247,0.28)",
              borderRadius: "100px",
              padding: "6px 16px",
              marginBottom: "30px",
            }}
          >
            <span
              className="pulse-dot"
              style={{
                display: "block",
                width: "6px",
                height: "6px",
                background: "#4F6EF7",
                borderRadius: "50%",
              }}
            />
            <span
              style={{
                color: "#4F6EF7",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              GROWTH · EXECUTION · AI TRANSFORMATION
            </span>
          </div>

          {/* Headline */}
          <h1
            className="display-xl"
            style={{ color: "#F7F8FC", marginBottom: "24px" }}
          >
            Build the Company
            <br />
            <span className="gradient-text">Your Growth Demands.</span>
          </h1>

          {/* Subhead */}
          <p
            style={{
              color: "#8892A4",
              fontSize: "18px",
              lineHeight: 1.75,
              maxWidth: "520px",
              marginBottom: "36px",
            }}
          >
            FutureReady Advisors helps founder-led companies eliminate growth
            bottlenecks, align leadership teams, and build AI-enabled
            organizations that scale.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              style={{
                background: "#4F6EF7",
                color: "#fff",
                borderRadius: "10px",
                padding: "14px 28px",
                fontSize: "15px",
                fontWeight: 700,
                textDecoration: "none",
                display: "inline-block",
                transition: "opacity 0.2s",
              }}
            >
              Schedule Assessment
            </Link>
            <Link
              href="/solutions"
              style={{
                background: "transparent",
                color: "#F7F8FC",
                border: "1px solid #1C2235",
                borderRadius: "10px",
                padding: "14px 28px",
                fontSize: "15px",
                fontWeight: 600,
                textDecoration: "none",
                display: "inline-block",
                transition: "border-color 0.2s",
              }}
            >
              Explore Solutions →
            </Link>
          </div>

          {/* Stats */}
          <div
            className="flex flex-wrap gap-8"
            style={{
              marginTop: "52px",
              paddingTop: "32px",
              borderTop: "1px solid #1C2235",
            }}
          >
            {[
              ["$2M–$50M", "Revenue Range Served"],
              ["3", "Signature Offers"],
              ["30+", "Years Combined Expertise"],
            ].map(([val, lbl]) => (
              <div key={lbl}>
                <div
                  style={{
                    color: "#F7F8FC",
                    fontSize: "26px",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {val}
                </div>
                <div
                  style={{
                    color: "#8892A4",
                    fontSize: "12px",
                    marginTop: "3px",
                  }}
                >
                  {lbl}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Assessment widget */}
        <div
          style={{
            flex: "0 0 auto",
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(36px)",
            transition: "opacity 0.75s ease 0.18s, transform 0.75s ease 0.18s",
          }}
        >
          <AssessmentWidget />
        </div>
      </div>
    </section>
  );
}
