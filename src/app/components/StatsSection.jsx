"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  {
    number: 12000,
    suffix: "+",
    label: "Teams worldwide",
    description: "From startups to enterprises",
    color: "#7c3aed",
    bg: "rgba(124, 58, 237, 0.08)",
    border: "rgba(124, 58, 237, 0.18)",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: 4.9,
    suffix: "/5",
    label: "Average rating",
    description: "Across 8,000+ reviews",
    isDecimal: true,
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.08)",
    border: "rgba(245, 158, 11, 0.18)",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    number: 99.99,
    suffix: "%",
    label: "Uptime SLA",
    description: "Guaranteed reliability",
    isDecimal: true,
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.08)",
    border: "rgba(16, 185, 129, 0.18)",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    number: 2,
    suffix: "M+",
    label: "Tasks completed",
    description: "Every single day",
    color: "#06b6d4",
    bg: "rgba(6, 182, 212, 0.08)",
    border: "rgba(6, 182, 212, 0.18)",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
];

function CountUpNumber({ target, suffix, isDecimal, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = isDecimal
        ? parseFloat((eased * target).toFixed(2))
        : Math.floor(eased * target);
      setCount(value);
      if (step >= steps) {
        setCount(target);
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [inView, target, isDecimal]);

  return (
    <span>
      {isDecimal ? count.toFixed(1) : count.toLocaleString()}
      {suffix}
    </span>
  );
}

const logos = ["Acme Corp", "Figma Co", "DevCraft", "Stripe Labs", "Vercel Inc", "Linear HQ"];

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stats" className="py-28 px-6 relative overflow-hidden">
      {/* Decorative gradient */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 pointer-events-none"
        style={{
          width: "600px",
          height: "300px",
          background: "radial-gradient(ellipse, rgba(6,182,212,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="badge mb-5">By the Numbers</span>
          <h2
            className="font-black mb-5"
            style={{
              fontSize: "clamp(1.9rem, 4vw, 3rem)",
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              color: "#e8e8f5",
            }}
          >
            Trusted by teams that{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa 0%, #67e8f9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              move fast
            </span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#7777aa" }}>
            The numbers speak for themselves. Here's what our community has
            built together.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="relative overflow-hidden group"
              style={{
                borderRadius: "1rem",
                background: "rgba(18, 19, 31, 0.7)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.07)",
                padding: "2rem 1.5rem",
                textAlign: "center",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = `1px solid ${stat.border}`;
                e.currentTarget.style.boxShadow = `0 0 30px ${stat.bg.replace("0.08", "0.25")}, 0 20px 60px rgba(0,0,0,0.3)`;
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {/* Hover background glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 20%, ${stat.bg.replace("0.08", "0.2")} 0%, transparent 70%)`,
                  borderRadius: "1rem",
                }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{
                    background: stat.bg,
                    border: `1px solid ${stat.border}`,
                    color: stat.color,
                  }}
                >
                  {stat.icon}
                </div>

                {/* Number */}
                <div
                  className="text-4xl font-black mb-2 leading-none"
                  style={{
                    background: `linear-gradient(135deg, ${stat.color}, ${stat.color}bb)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    letterSpacing: "-0.03em",
                  }}
                >
                  <CountUpNumber
                    target={stat.number}
                    suffix={stat.suffix}
                    isDecimal={stat.isDecimal}
                    inView={inView}
                  />
                </div>

                <p className="text-sm font-semibold mb-1" style={{ color: "#d0d0e8" }}>
                  {stat.label}
                </p>
                <p className="text-xs" style={{ color: "#6666a0" }}>
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logos bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-8" style={{ color: "#44446a" }}>
            Trusted by innovative companies worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {logos.map((company) => (
              <span
                key={company}
                className="text-sm font-bold tracking-widest uppercase transition-colors duration-200 cursor-default"
                style={{ color: "#33335a" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#6666a0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#33335a")}
              >
                {company}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
