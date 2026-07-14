"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="hero-bg min-h-screen flex items-center justify-center px-6 pt-24 pb-20"
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(124,58,237,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <motion.div
        className="max-w-5xl mx-auto text-center relative z-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Badge */}
        <motion.div variants={item} className="flex justify-center mb-6">
          <span className="badge">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
            Now in public beta — Free forever for small teams
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="section-heading text-5xl md:text-7xl font-black mb-6"
          style={{ letterSpacing: "-0.03em" }}
        >
          Where Ideas Meet{" "}
          <span className="gradient-text">Intelligent</span>
          <br />
          Collaboration
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={item}
          className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          Nexus combines AI-powered workflows, real-time editing, and smart
          automation to help your team move faster, think clearer, and ship
          what actually matters.
        </motion.p>

        {/* CTA Group */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#" className="btn-primary text-base">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
              <path
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            Start for free
          </a>
          <a href="#features" className="btn-ghost text-base">
            See how it works
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
              <path
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 18l6-6-6-6"
              />
            </svg>
          </a>
        </motion.div>

        {/* Social proof */}
        <motion.div
          variants={item}
          className="mt-14 flex flex-col items-center gap-4"
        >
          <div className="flex -space-x-3">
            {["🧑‍💼", "👩‍💻", "🧑‍🎨", "👨‍🔬", "👩‍🚀"].map((emoji, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg border-2"
                style={{
                  background: `hsl(${220 + i * 30}, 60%, 20%)`,
                  borderColor: "var(--background)",
                }}
              >
                {emoji}
              </div>
            ))}
          </div>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            <span style={{ color: "var(--foreground)", fontWeight: 600 }}>
              12,000+
            </span>{" "}
            teams already on board
          </p>
        </motion.div>

        {/* Hero visual */}
        <motion.div
          variants={item}
          className="mt-16 relative float-animation"
        >
          <div
            className="glass-card p-2 mx-auto max-w-4xl"
            style={{
              boxShadow:
                "0 0 80px rgba(124, 58, 237, 0.25), 0 40px 80px rgba(0,0,0,0.5)",
            }}
          >
            {/* Fake browser chrome */}
            <div
              className="flex items-center gap-2 px-4 py-3 rounded-t-xl"
              style={{ borderBottom: "1px solid var(--border)", background: "rgba(18,19,31,0.8)" }}
            >
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <div
                className="ml-4 flex-1 h-6 rounded-md px-3 text-xs flex items-center"
                style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-muted)" }}
              >
                app.nexus.io/workspace
              </div>
            </div>
            {/* Dashboard preview */}
            <div
              className="rounded-b-xl overflow-hidden"
              style={{
                background: "linear-gradient(160deg, #12131f 0%, #0d0e1a 100%)",
                minHeight: "280px",
                padding: "1.5rem",
              }}
            >
              <div className="grid grid-cols-3 gap-4 mb-4">
                {[
                  { label: "Active Projects", val: "24", color: "#7c3aed" },
                  { label: "Tasks Done", val: "1,284", color: "#06b6d4" },
                  { label: "Team Members", val: "38", color: "#10b981" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl p-4"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold" style={{ color: stat.color }}>
                      {stat.val}
                    </p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div
                  className="rounded-xl p-4 col-span-2 md:col-span-1"
                  style={{
                    background: "rgba(124,58,237,0.08)",
                    border: "1px solid rgba(124,58,237,0.15)",
                  }}
                >
                  <p className="text-xs font-semibold mb-3" style={{ color: "var(--accent-light)" }}>
                    Recent Activity
                  </p>
                  {["Design review completed", "Sprint planning scheduled", "API v2 deployed"].map(
                    (act, i) => (
                      <div key={i} className="flex items-center gap-2 py-1.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: ["#7c3aed", "#06b6d4", "#10b981"][i] }}
                        />
                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                          {act}
                        </span>
                      </div>
                    )
                  )}
                </div>
                <div
                  className="rounded-xl p-4 hidden md:block"
                  style={{
                    background: "rgba(6,182,212,0.06)",
                    border: "1px solid rgba(6,182,212,0.1)",
                  }}
                >
                  <p className="text-xs font-semibold mb-3" style={{ color: "#67e8f9" }}>
                    AI Suggestions
                  </p>
                  {["Optimize sprint velocity", "3 blockers detected", "Deadline risk: low"].map(
                    (s, i) => (
                      <div key={i} className="flex items-center gap-2 py-1.5">
                        <span className="text-xs">✦</span>
                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                          {s}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
