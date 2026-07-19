"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const bulletPoints = [
  {
    icon: "🚀",
    title: "Built for Speed",
    desc: "Sub-100ms latency on all real-time operations.",
  },
  {
    icon: "🧠",
    title: "AI-First Philosophy",
    desc: "Every feature is powered by our proprietary language model.",
  },
  {
    icon: "🌍",
    title: "Global Infrastructure",
    desc: "Distributed across 14 regions for ultra-low latency worldwide.",
  },
  {
    icon: "♻️",
    title: "Sustainable by Design",
    desc: "100% carbon-neutral cloud infrastructure since day one.",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-28 px-6 relative overflow-hidden" aria-labelledby="about-heading">
      {/* Decorative blob */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div
              className="glass-card p-8 relative overflow-hidden"
              style={{
                boxShadow: "0 0 80px rgba(124, 58, 237, 0.15)",
              }}
            >
              {/* Decorative code-like blocks */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black"
                    style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}
                  >
                    N
                  </div>
                  <span className="font-bold text-sm">Nexus Platform</span>
                  <span
                    className="ml-auto text-xs px-2 py-1 rounded-full"
                    style={{ background: "rgba(16,185,129,0.15)", color: "#10b981" }}
                  >
                    ● Live
                  </span>
                </div>

                {/* Team members online */}
                <div
                  className="rounded-xl p-4"
                  style={{
                    background: "rgba(124,58,237,0.08)",
                    border: "1px solid rgba(124,58,237,0.15)",
                  }}
                >
                  <p className="text-xs font-semibold mb-3" style={{ color: "var(--accent-light)" }}>
                    Team Online
                  </p>
                  {[
                    { name: "Sarah Chen", role: "Product Lead", emoji: "👩‍💼", color: "#7c3aed" },
                    { name: "Marcus Roy", role: "Engineering", emoji: "👨‍💻", color: "#06b6d4" },
                    { name: "Priya Nair", role: "Design", emoji: "🧑‍🎨", color: "#10b981" },
                  ].map((member) => (
                    <div key={member.name} className="flex items-center gap-3 py-2">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                        style={{ background: `${member.color}22`, border: `1px solid ${member.color}40` }}
                      >
                        {member.emoji}
                      </div>
                      <div>
                        <p className="text-xs font-semibold" style={{ color: "var(--foreground)" }}>
                          {member.name}
                        </p>
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                          {member.role}
                        </p>
                      </div>
                      <span
                        className="ml-auto w-2 h-2 rounded-full"
                        style={{ background: "#10b981" }}
                      />
                    </div>
                  ))}
                </div>

                {/* Progress bars */}
                <div
                  className="rounded-xl p-4"
                  style={{
                    background: "rgba(6,182,212,0.06)",
                    border: "1px solid rgba(6,182,212,0.1)",
                  }}
                >
                  <p className="text-xs font-semibold mb-3" style={{ color: "#67e8f9" }}>
                    Sprint Progress
                  </p>
                  {[
                    { label: "Design System", pct: 92 },
                    { label: "API Integration", pct: 67 },
                    { label: "QA Testing", pct: 45 },
                  ].map((item) => (
                    <div key={item.label} className="mb-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span style={{ color: "var(--text-muted)" }}>{item.label}</span>
                        <span style={{ color: "var(--foreground)" }}>{item.pct}%</span>
                      </div>
                      <div
                        className="h-1.5 rounded-full overflow-hidden"
                        style={{ background: "rgba(255,255,255,0.06)" }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${item.pct}%`,
                            background: "linear-gradient(90deg, #7c3aed, #06b6d4)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="badge mb-4">About Nexus</span>
            <h2 id="about-heading" className="section-heading mb-6">
              Built by a team that{" "}
              <span className="gradient-text">actually ships</span>
            </h2>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "#7777aa", lineHeight: 1.8 }}
            >
              We started Nexus in 2022 because we were frustrated with fragmented tooling.
              Our founding team of engineers and designers from Google, Stripe, and Notion came
              together with one goal: build the collaboration platform we always wished existed.
              <br />
              <br />
              Today, Nexus powers over 12,000 teams across 80+ countries — from scrappy
              startups to Fortune 500 enterprises. We're obsessed with velocity, clarity, and
              making software teams genuinely happy at work.
            </p>

            <ul className="space-y-4">
              {bulletPoints.map((point, i) => (
                <motion.li
                  key={point.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <span className="text-2xl mt-0.5">{point.icon}</span>
                  <div>
                    <p className="font-semibold text-sm mb-0.5" style={{ color: "#d0d0e8" }}>{point.title}</p>
                    <p className="text-sm" style={{ color: "#7777aa", lineHeight: 1.7 }}>
                      {point.desc}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 flex gap-4">
              <a href="#" className="btn-primary text-sm">
                Read our story
              </a>
              <a href="#" className="btn-ghost text-sm">
                Meet the team
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
