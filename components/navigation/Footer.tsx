import Link from "next/link";
import { SITE, NAV_LINKS, SOLUTIONS } from "@/lib/data";

export default function Footer() {
  return (
    <footer style={{ background: "#0A0E1A", borderTop: "1px solid #1C2235" }}>
      <div
        className="mx-auto"
        style={{ maxWidth: "1200px", padding: "64px 24px 40px" }}
      >
        {/* Top row */}
        <div
          className="flex flex-wrap justify-between gap-12"
          style={{ marginBottom: "56px" }}
        >
          {/* Brand */}
          <div style={{ maxWidth: "280px" }}>
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="flex items-center justify-center rounded-lg"
                style={{ width: "28px", height: "28px", background: "#4F6EF7" }}
              >
                <span className="text-white font-black" style={{ fontSize: "12px" }}>
                  FR
                </span>
              </div>
              <span
                className="text-white font-bold"
                style={{ fontSize: "14px" }}
              >
                FutureReady Advisors
              </span>
            </div>
            <p style={{ color: "#8892A4", fontSize: "13px", lineHeight: "1.7" }}>
              Growth Strategy · Execution Architecture · AI Transformation for
              founder-led companies between $2M and $50M.
            </p>
            <div className="mt-5" style={{ color: "#8892A4", fontSize: "13px" }}>
              <a
                href={`mailto:${SITE.email}`}
                className="hover:text-white transition-colors duration-150"
                style={{ color: "#8892A4", textDecoration: "none", display: "block", marginBottom: "6px" }}
              >
                {SITE.email}
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-12">
            <div>
              <p
                className="font-bold mb-4"
                style={{ color: "#F7F8FC", fontSize: "13px" }}
              >
                Services
              </p>
              <ul className="space-y-3" style={{ listStyle: "none" }}>
                {SOLUTIONS.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/solutions#${s.id}`}
                      className="transition-colors duration-150 no-underline"
                      style={{ color: "#8892A4", fontSize: "13px" }}
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p
                className="font-bold mb-4"
                style={{ color: "#F7F8FC", fontSize: "13px" }}
              >
                Company
              </p>
              <ul className="space-y-3" style={{ listStyle: "none" }}>
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors duration-150 no-underline"
                      style={{ color: "#8892A4", fontSize: "13px" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p
                className="font-bold mb-4"
                style={{ color: "#F7F8FC", fontSize: "13px" }}
              >
                Industries
              </p>
              <ul className="space-y-3" style={{ listStyle: "none" }}>
                {[
                  "Professional Services",
                  "Technology Services",
                  "Industrial Services",
                  "Specialty Manufacturing",
                  "Distribution",
                ].map((ind) => (
                  <li key={ind}>
                    <Link
                      href="/who-we-help"
                      className="transition-colors duration-150 no-underline"
                      style={{ color: "#8892A4", fontSize: "13px" }}
                    >
                      {ind}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div
          className="flex flex-wrap justify-between items-center gap-4"
          style={{ borderTop: "1px solid #1C2235", paddingTop: "28px" }}
        >
          <p style={{ color: "#8892A4", fontSize: "12px" }}>
            © 2026 FutureReady Advisors. All rights reserved.
          </p>
          <p style={{ color: "#8892A4", fontSize: "12px" }}>
            Robert Goldberg &nbsp;·&nbsp; Jack Lee &nbsp;·&nbsp; Hoel Bautista
          </p>
        </div>
      </div>
    </footer>
  );
}
