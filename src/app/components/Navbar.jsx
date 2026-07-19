"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Stats", href: "#stats" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.35, rootMargin: "-80px 0px 0px 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        paddingTop: scrolled ? "0" : "0.5rem",
      }}
    >
      <div
        className="transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(10, 11, 20, 0.88)"
            : "transparent",
          backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(124, 58, 237, 0.12)"
            : "none",
          boxShadow: scrolled
            ? "0 1px 40px rgba(0,0,0,0.3)"
            : "none",
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#hero"
            className="flex items-center gap-2.5 text-xl font-bold"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black text-white"
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                boxShadow: "0 0 16px rgba(124, 58, 237, 0.5)",
              }}
            >
              N
            </span>
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #67e8f9)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Nexus
            </span>
          </motion.a>

          {/* Desktop nav */}
          <motion.ul
            className="hidden md:flex items-center gap-1"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {navLinks.map(({ label, href }) => {
              const isActive = activeSection === href.replace("#", "");
              return (
                <li key={label}>
                  <a
                    href={href}
                    className="relative px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-1 group"
                    style={{
                      color: isActive ? "#e2e2f0" : "#8888aa",
                    }}
                  >
                    {/* Hover background */}
                    <span
                      className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    />
                    <span className="relative">{label}</span>
                    {/* Active indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="active-nav"
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full"
                        style={{
                          width: "60%",
                          background: "linear-gradient(90deg, #7c3aed, #06b6d4)",
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </motion.ul>

          {/* CTA Buttons */}
          <motion.div
            className="hidden md:flex items-center gap-2.5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a
              href="#"
              className="px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200"
              style={{ color: "#8888aa" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#e2e2f0";
                e.currentTarget.style.background = "rgba(255,255,255,0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#8888aa";
                e.currentTarget.style.background = "transparent";
              }}
            >
              Sign in
            </a>
            <a
              href="#"
              className="px-4 py-2 text-sm font-semibold rounded-lg text-white transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                boxShadow: "0 0 20px rgba(124, 58, 237, 0.35)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0 32px rgba(124, 58, 237, 0.6)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 0 20px rgba(124, 58, 237, 0.35)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Get started free
            </a>
          </motion.div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg transition-colors duration-200"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            style={{ color: "var(--foreground)" }}
          >
            <span
              className="block w-5 h-0.5 rounded-full transition-all duration-300"
              style={{
                background: "currentColor",
                transform: mobileOpen ? "rotate(45deg) translateY(7px)" : "",
              }}
            />
            <span
              className="block w-5 h-0.5 rounded-full transition-all duration-300"
              style={{
                background: "currentColor",
                opacity: mobileOpen ? 0 : 1,
                transform: mobileOpen ? "scaleX(0)" : "",
              }}
            />
            <span
              className="block w-5 h-0.5 rounded-full transition-all duration-300"
              style={{
                background: "currentColor",
                transform: mobileOpen ? "rotate(-45deg) translateY(-7px)" : "",
              }}
            />
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-3 mt-2 rounded-2xl overflow-hidden"
            style={{
              background: "rgba(18, 19, 31, 0.96)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(124, 58, 237, 0.15)",
              boxShadow: "0 16px 40px rgba(0,0,0,0.4)",
            }}
          >
            <div className="px-4 py-5 flex flex-col gap-1">
              {navLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="text-sm font-medium py-2.5 px-3 rounded-xl transition-all duration-200"
                  style={{ color: "#9999bb" }}
                  onClick={() => setMobileOpen(false)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#e2e2f0";
                    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#9999bb";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  {label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                <a
                  href="#"
                  className="w-full block text-center py-2.5 text-sm font-semibold rounded-xl text-white"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                    boxShadow: "0 0 20px rgba(124, 58, 237, 0.3)",
                  }}
                >
                  Get started free
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
