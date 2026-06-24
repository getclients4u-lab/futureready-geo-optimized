"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/data";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(10,14,26,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #1C2235" : "none",
      }}
    >
      <div
        className="mx-auto flex items-center justify-between"
        style={{ maxWidth: "1200px", padding: "0 24px", height: "68px" }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 no-underline">
          <div
            className="flex items-center justify-center rounded-lg"
            style={{ width: "32px", height: "32px", background: "#4F6EF7" }}
          >
            <span className="text-white font-black text-sm">FR</span>
          </div>
          <span className="text-white font-bold" style={{ fontSize: "15px", letterSpacing: "-0.01em" }}>
            FutureReady Advisors
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center" style={{ gap: "28px" }}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors duration-150 no-underline"
              style={{
                color: pathname === link.href ? "#F7F8FC" : "#8892A4",
                fontSize: "14px",
                fontWeight: pathname === link.href ? 600 : 400,
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="no-underline font-bold transition-opacity duration-150 hover:opacity-85"
            style={{
              background: "#4F6EF7",
              color: "#fff",
              borderRadius: "8px",
              padding: "9px 18px",
              fontSize: "13px",
            }}
          >
            Schedule Assessment
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ width: "32px", height: "32px", background: "none", border: "none", cursor: "pointer" }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block transition-all duration-200"
              style={{
                width: "20px",
                height: "2px",
                background: "#8892A4",
                borderRadius: "1px",
                transformOrigin: "center",
                transform:
                  menuOpen
                    ? i === 0 ? "rotate(45deg) translate(3px, 3px)"
                    : i === 1 ? "opacity: 0"
                    : "rotate(-45deg) translate(3px, -3px)"
                    : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            background: "#0F1525",
            borderTop: "1px solid #1C2235",
            padding: "20px 24px 28px",
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block no-underline py-3 transition-colors duration-150"
              style={{
                color: pathname === link.href ? "#F7F8FC" : "#8892A4",
                fontSize: "16px",
                borderBottom: "1px solid #1C2235",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="block no-underline font-bold text-center mt-5"
            style={{
              background: "#4F6EF7",
              color: "#fff",
              borderRadius: "8px",
              padding: "12px",
              fontSize: "15px",
            }}
          >
            Schedule Assessment
          </Link>
        </div>
      )}
    </nav>
  );
}
