"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { SITE, PARTNERS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a Growth Readiness Assessment with FutureReady Advisors. We'll identify your biggest constraints and show you what a path forward looks like.",
  openGraph: {
    title: "Contact — FutureReady Advisors",
    description:
      "Schedule a Growth Readiness Assessment. We'll identify your constraints and outline a path forward.",
  },
};

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    title: "",
    revenue: "",
    employees: "",
    industry: "",
    message: "",
    interest: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function update(key: string, val: string) {
    setForm((p) => ({ ...p, [key]: val }));
  }

  async function submit() {
    if (!form.name || !form.email || !form.company) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSent(true);
  }

  const isValid = form.name && form.email && form.company;

  return (
    <>
      {/* Hero */}
      <section style={{ background: "#0A0E1A", padding: "140px 24px 60px", borderBottom: "1px solid #1C2235" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Eyebrow>Get Started</Eyebrow>
          <h1 className="display-lg" style={{ color: "#F7F8FC", marginBottom: "18px", maxWidth: "620px" }}>
            Let's talk about your company.
          </h1>
          <p style={{ color: "#8892A4", fontSize: "18px", lineHeight: 1.75, maxWidth: "520px" }}>
            Schedule a Growth Readiness Assessment with our team. In one conversation, we'll identify your biggest constraints and show you what a path forward looks like.
          </p>
        </div>
      </section>

      {/* Form + info */}
      <section style={{ background: "#0A0E1A", padding: "60px 24px 100px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "60px", alignItems: "start" }}>

          {/* Left: contact info */}
          <div>
            <h2 className="display-sm" style={{ color: "#F7F8FC", marginBottom: "16px" }}>Contact Information</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "40px" }}>
              {[
                ["📧", "Email", SITE.email],
                ["🌐", "Website", SITE.url.replace("https://", "")],
              ].map(([icon, label, value]) => (
                <div key={label} className="flex items-start gap-3">
                  <span style={{ fontSize: "20px", marginTop: "1px" }}>{icon}</span>
                  <div>
                    <p style={{ color: "#8892A4", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "2px" }}>{label}</p>
                    <p style={{ color: "#F7F8FC", fontSize: "14px" }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ color: "#F7F8FC", fontSize: "15px", fontWeight: 700, marginBottom: "16px" }}>The FutureReady Team</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {PARTNERS.map((p) => (
                <div key={p.id} className="flex items-center gap-3" style={{ background: "#0F1525", padding: "14px 16px" }}>
                  <div style={{ width: "34px", height: "34px", background: `${p.color}1A`, border: `1px solid ${p.color}30`, borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: p.color, fontWeight: 800, fontSize: "12px" }}>{p.initials}</span>
                  </div>
                  <div>
                    <p style={{ color: "#F7F8FC", fontSize: "14px", fontWeight: 600 }}>{p.name}</p>
                    <p style={{ color: p.color, fontSize: "11px" }}>{p.title.split("·")[1]?.trim()}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "32px", padding: "20px", background: "#0F1525", border: "1px solid #1C2235", borderRadius: "10px" }}>
              <p style={{ color: "#F7F8FC", fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>Response Time</p>
              <p style={{ color: "#8892A4", fontSize: "13px", lineHeight: 1.65 }}>We respond to every inquiry within one business day. For time-sensitive situations, note that in your message.</p>
            </div>
          </div>

          {/* Right: form */}
          {!sent ? (
            <div style={{ background: "#0F1525", border: "1px solid #1C2235", borderRadius: "16px", padding: "36px" }}>
              <h3 style={{ color: "#F7F8FC", fontSize: "18px", fontWeight: 700, marginBottom: "6px" }}>Schedule Your Assessment</h3>
              <p style={{ color: "#8892A4", fontSize: "13px", marginBottom: "28px" }}>Tell us about your company and we'll be in touch.</p>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {/* Name + Email */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  {[{ label: "Full Name *", key: "name", placeholder: "Jane Smith" }, { label: "Email Address *", key: "email", placeholder: "jane@company.com" }].map(({ label, key, placeholder }) => (
                    <div key={key}>
                      <label style={{ color: "#8892A4", fontSize: "11px", fontWeight: 700, display: "block", marginBottom: "6px", letterSpacing: "0.06em" }}>{label}</label>
                      <input value={form[key as keyof typeof form]} onChange={(e) => update(key, e.target.value)} placeholder={placeholder} style={{ width: "100%", background: "#0A0E1A", border: "1px solid #1C2235", borderRadius: "7px", padding: "10px 13px", color: "#F7F8FC", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
                    </div>
                  ))}
                </div>

                {/* Company + Title */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  {[{ label: "Company *", key: "company", placeholder: "Acme Corp" }, { label: "Your Title", key: "title", placeholder: "CEO / Founder" }].map(({ label, key, placeholder }) => (
                    <div key={key}>
                      <label style={{ color: "#8892A4", fontSize: "11px", fontWeight: 700, display: "block", marginBottom: "6px", letterSpacing: "0.06em" }}>{label}</label>
                      <input value={form[key as keyof typeof form]} onChange={(e) => update(key, e.target.value)} placeholder={placeholder} style={{ width: "100%", background: "#0A0E1A", border: "1px solid #1C2235", borderRadius: "7px", padding: "10px 13px", color: "#F7F8FC", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
                    </div>
                  ))}
                </div>

                {/* Revenue + Employees */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div>
                    <label style={{ color: "#8892A4", fontSize: "11px", fontWeight: 700, display: "block", marginBottom: "6px", letterSpacing: "0.06em" }}>Annual Revenue</label>
                    <select value={form.revenue} onChange={(e) => update("revenue", e.target.value)} style={{ width: "100%", background: "#0A0E1A", border: "1px solid #1C2235", borderRadius: "7px", padding: "10px 13px", color: form.revenue ? "#F7F8FC" : "#8892A4", fontSize: "14px", outline: "none" }}>
                      <option value="">Select range</option>
                      {["Under $2M", "$2M–$5M", "$5M–$15M", "$15M–$30M", "$30M–$50M", "$50M+"].map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ color: "#8892A4", fontSize: "11px", fontWeight: 700, display: "block", marginBottom: "6px", letterSpacing: "0.06em" }}>Employees</label>
                    <select value={form.employees} onChange={(e) => update("employees", e.target.value)} style={{ width: "100%", background: "#0A0E1A", border: "1px solid #1C2235", borderRadius: "7px", padding: "10px 13px", color: form.employees ? "#F7F8FC" : "#8892A4", fontSize: "14px", outline: "none" }}>
                      <option value="">Select range</option>
                      {["1–10", "11–25", "26–50", "51–100", "101–200", "200+"].map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                </div>

                {/* Interest */}
                <div>
                  <label style={{ color: "#8892A4", fontSize: "11px", fontWeight: 700, display: "block", marginBottom: "6px", letterSpacing: "0.06em" }}>Area of Interest</label>
                  <select value={form.interest} onChange={(e) => update("interest", e.target.value)} style={{ width: "100%", background: "#0A0E1A", border: "1px solid #1C2235", borderRadius: "7px", padding: "10px 13px", color: form.interest ? "#F7F8FC" : "#8892A4", fontSize: "14px", outline: "none" }}>
                    <option value="">Select an offer</option>
                    <option value="assessment">Growth Readiness Assessment™</option>
                    <option value="architecture">Growth & Execution Architecture™</option>
                    <option value="blueprint">Digital Workforce Blueprint™</option>
                    <option value="geo">GEO Optimization</option>
                    <option value="general">General conversation</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label style={{ color: "#8892A4", fontSize: "11px", fontWeight: 700, display: "block", marginBottom: "6px", letterSpacing: "0.06em" }}>What's your biggest challenge right now?</label>
                  <textarea value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Briefly describe what you're trying to solve..." rows={4} style={{ width: "100%", background: "#0A0E1A", border: "1px solid #1C2235", borderRadius: "7px", padding: "10px 13px", color: "#F7F8FC", fontSize: "14px", outline: "none", resize: "vertical", boxSizing: "border-box" }} />
                </div>

                <button
                  onClick={submit}
                  disabled={!isValid || loading}
                  style={{ background: isValid ? "#4F6EF7" : "#1C2235", color: isValid ? "#fff" : "#8892A4", border: "none", borderRadius: "8px", padding: "14px", fontSize: "15px", fontWeight: 700, cursor: isValid ? "pointer" : "not-allowed", transition: "all 0.2s" }}
                >
                  {loading ? "Submitting…" : "Request Assessment →"}
                </button>

                <p style={{ color: "#8892A4", fontSize: "11px", textAlign: "center" }}>
                  We respond within one business day. No spam, ever.
                </p>
              </div>
            </div>
          ) : (
            <div style={{ background: "#0F1525", border: "1px solid #22C9A040", borderRadius: "16px", padding: "56px 36px", textAlign: "center" }}>
              <div style={{ width: "56px", height: "56px", background: "rgba(34,201,160,0.14)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                <span style={{ color: "#22C9A0", fontSize: "24px" }}>✓</span>
              </div>
              <h3 style={{ color: "#F7F8FC", fontSize: "22px", fontWeight: 700, marginBottom: "12px" }}>
                We'll be in touch shortly, {form.name.split(" ")[0]}.
              </h3>
              <p style={{ color: "#8892A4", fontSize: "15px", lineHeight: 1.7 }}>
                A FutureReady partner will reach out within one business day to schedule your Growth Readiness Assessment.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
