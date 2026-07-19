"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.25 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] } },
};

// Avatar data with gradient initials replacing emoji
const avatars = [
  { initials: "JD", from: "#7c3aed", to: "#a78bfa" },
  { initials: "AS", from: "#0e7490", to: "#06b6d4" },
  { initials: "MK", from: "#065f46", to: "#10b981" },
  { initials: "LR", from: "#92400e", to: "#f59e0b" },
  { initials: "PR", from: "#9d174d", to: "#ec4899" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="hero-bg min-h-screen flex items-center justify-center px-6 pt-24 pb-20 relative overflow-hidden"
    >
      {/* Animated radial blobs */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: "900px",
          height: "900px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124, 58, 237, 0.18) 0%, transparent 65%)",
          top: "-280px",
          left: "-200px",
          animation: "pulse-glow 9s ease-in-out infinite",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 65%)",
          bottom: "-150px",
          right: "-150px",
          animation: "pulse-glow 11s ease-in-out infinite reverse",
        }}
      />
      {/* Fine grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(124,58,237,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.08) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 100%)",
        }}
      />

      <motion.div
        className="max-w-5xl mx-auto text-center relative z-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Badge */}
        <motion.div variants={item} className="flex justify-center mb-8">
          <span className="badge">
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{ background: "#4ade80", boxShadow: "0 0 6px #4ade80", animation: "pulse 2s ease-in-out infinite" }}
            />
            Now in public beta — Free forever for small teams
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-black mb-6 text-white"
          style={{
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
          }}
        >
          Where Ideas Meet{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #a78bfa 0%, #67e8f9 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Intelligent
          </span>
          <br />
          Collaboration
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={item}
          className="max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{
            fontSize: "1.125rem",
            color: "#9999bb",
            lineHeight: 1.75,
          }}
        >
          Nexus combines AI-powered workflows, real-time editing, and smart
          automation to help your team move faster, think clearer, and ship
          what actually matters.
        </motion.p>

        {/* CTA Group */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <a
            href="#"
            id="hero-cta-primary"
            className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-base transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
              boxShadow: "0 0 24px rgba(124, 58, 237, 0.45), 0 4px 16px rgba(0,0,0,0.3)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 0 48px rgba(124, 58, 237, 0.7), 0 4px 24px rgba(0,0,0,0.4)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 0 24px rgba(124, 58, 237, 0.45), 0 4px 16px rgba(0,0,0,0.3)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Start for free
            <svg
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
            </svg>
          </a>
          <a
            href="#features"
            id="hero-cta-secondary"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-base transition-all duration-300"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#c4c4d8",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(167,139,250,0.5)";
              e.currentTarget.style.color = "#e2e2f0";
              e.currentTarget.style.background = "rgba(124, 58, 237, 0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
              e.currentTarget.style.color = "#c4c4d8";
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
            }}
          >
            See how it works
            <svg
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
            </svg>
          </a>
        </motion.div>

        {/* Social proof */}
        <motion.div
          variants={item}
          className="mt-12 flex flex-col items-center gap-3"
        >
          <div className="flex -space-x-2.5">
            {avatars.map((avatar, i) => (
              <div
                key={i}
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{
                  background: `linear-gradient(135deg, ${avatar.from}, ${avatar.to})`,
                  border: "2px solid var(--background)",
                  boxShadow: `0 0 10px ${avatar.from}50`,
                }}
              >
                {avatar.initials}
              </div>
            ))}
          </div>
          <p className="text-sm" style={{ color: "#7777aa" }}>
            <span style={{ color: "#e2e2f0", fontWeight: 600 }}>12,000+</span>{" "}
            teams already on board — no credit card required
          </p>
        </motion.div>

        {/* Hero visual — Dashboard preview */}
        <motion.div
          variants={item}
          className="mt-16 relative"
          style={{ animation: "float 7s ease-in-out infinite" }}
        >
          <div
            className="glass-card p-1.5 mx-auto max-w-4xl"
            style={{
              boxShadow:
                "0 0 0 1px rgba(124, 58, 237, 0.2), 0 0 80px rgba(124, 58, 237, 0.2), 0 40px 120px rgba(0,0,0,0.6)",
            }}
          >
            {/* Browser chrome */}
            <div
              className="flex items-center gap-1.5 px-4 py-3 rounded-t-xl"
              style={{
                background: "rgba(15, 16, 28, 0.9)",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <span className="w-3 h-3 rounded-full" style={{ background: "#ef4444", opacity: 0.7 }} />
              <span className="w-3 h-3 rounded-full" style={{ background: "#f59e0b", opacity: 0.7 }} />
              <span className="w-3 h-3 rounded-full" style={{ background: "#22c55e", opacity: 0.7 }} />
              <div
                className="ml-4 flex-1 h-6 rounded-md px-3 text-xs flex items-center"
                style={{ background: "rgba(255,255,255,0.04)", color: "#55557a" }}
              >
                <svg width="10" height="10" fill="none" viewBox="0 0 24 24" className="mr-1.5">
                  <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                  <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M12 8v4l3 3" />
                </svg>
                app.nexus.io/workspace
              </div>
            </div>

            {/* Dashboard body */}
            <div
              className="rounded-b-xl overflow-hidden"
              style={{
                background: "linear-gradient(160deg, #0f1020 0%, #0a0b18 100%)",
                minHeight: "300px",
                padding: "1.25rem",
              }}
            >
              {/* Stat cards row */}
              <div className="grid grid-cols-3 gap-3 mb-3">
                {[
                  { label: "Active Projects", val: "24", icon: "📋", color: "#7c3aed", bg: "rgba(124,58,237,0.1)", border: "rgba(124,58,237,0.18)" },
                  { label: "Tasks Done", val: "1,284", icon: "✅", color: "#06b6d4", bg: "rgba(6,182,212,0.08)", border: "rgba(6,182,212,0.15)" },
                  { label: "Team Members", val: "38", icon: "👥", color: "#10b981", bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.15)" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl p-3.5 flex items-start justify-between"
                    style={{
                      background: stat.bg,
                      border: `1px solid ${stat.border}`,
                    }}
                  >
                    <div>
                      <p className="text-xs mb-1.5" style={{ color: "#6666aa" }}>
                        {stat.label}
                      </p>
                      <p className="text-2xl font-bold leading-none" style={{ color: stat.color }}>
                        {stat.val}
                      </p>
                    </div>
                    <span className="text-lg opacity-70">{stat.icon}</span>
                  </div>
                ))}
              </div>

              {/* Bottom panels */}
              <div className="grid grid-cols-2 gap-3">
                {/* Recent Activity */}
                <div
                  className="rounded-xl p-3.5"
                  style={{
                    background: "rgba(124,58,237,0.07)",
                    border: "1px solid rgba(124,58,237,0.14)",
                  }}
                >
                  <p className="text-xs font-semibold mb-3 flex items-center gap-1.5" style={{ color: "#a78bfa" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                    Recent Activity
                  </p>
                  {[
                    { text: "Design review completed", time: "2m ago", dot: "#7c3aed" },
                    { text: "Sprint planning scheduled", time: "15m ago", dot: "#06b6d4" },
                    { text: "API v2 deployed", time: "1h ago", dot: "#10b981" },
                    { text: "New member joined", time: "2h ago", dot: "#f59e0b" },
                  ].map((act, i) => (
                    <div key={i} className="flex items-center justify-between py-1.5 gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: act.dot }} />
                        <span className="text-xs" style={{ color: "#9999bb" }}>{act.text}</span>
                      </div>
                      <span className="text-xs flex-shrink-0" style={{ color: "#55557a" }}>{act.time}</span>
                    </div>
                  ))}
                </div>

                {/* AI Suggestions */}
                <div
                  className="rounded-xl p-3.5 hidden md:block"
                  style={{
                    background: "rgba(6,182,212,0.05)",
                    border: "1px solid rgba(6,182,212,0.12)",
                  }}
                >
                  <p className="text-xs font-semibold mb-3 flex items-center gap-1.5" style={{ color: "#67e8f9" }}>
                    <span className="text-xs">✦</span>
                    AI Suggestions
                  </p>
                  {[
                    { text: "Optimize sprint velocity", type: "Performance" },
                    { text: "3 blockers detected", type: "Alert" },
                    { text: "Deadline risk: low", type: "Status" },
                    { text: "Review 5 PRs pending", type: "Action" },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center gap-2 py-1.5">
                      <span className="text-xs" style={{ color: "#06b6d4" }}>✦</span>
                      <span className="text-xs" style={{ color: "#9999bb" }}>{s.text}</span>
                      <span
                        className="ml-auto text-xs px-1.5 py-0.5 rounded-md flex-shrink-0"
                        style={{
                          background: "rgba(6,182,212,0.12)",
                          color: "#67e8f9",
                          fontSize: "0.65rem",
                        }}
                      >
                        {s.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Glow reflection under preview */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{
              width: "70%",
              height: "80px",
              background: "radial-gradient(ellipse, rgba(124,58,237,0.25) 0%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
