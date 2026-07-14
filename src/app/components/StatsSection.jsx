"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  {
    number: 12000,
    suffix: "+",
    label: "Teams worldwide",
    description: "From startups to enterprises",
    icon: "🌍",
  },
  {
    number: 4.9,
    suffix: "/5",
    label: "Average rating",
    description: "Across 8,000+ reviews",
    icon: "⭐",
    isDecimal: true,
  },
  {
    number: 99.99,
    suffix: "%",
    label: "Uptime SLA",
    description: "Guaranteed reliability",
    icon: "⚡",
    isDecimal: true,
  },
  {
    number: 2,
    suffix: "M+",
    label: "Tasks completed",
    description: "Every single day",
    icon: "✅",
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
    <span className="stat-number">
      {isDecimal ? count.toFixed(1) : count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stats" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="badge mb-4">By the Numbers</span>
          <h2 className="section-heading mb-5">
            Trusted by teams that{" "}
            <span className="gradient-text">move fast</span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>
            The numbers speak for themselves. Here's what our community has
            built together.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card p-8 text-center group hover:border-purple-500/40 transition-all duration-300"
              style={{
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Background glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(124,58,237,0.08) 0%, transparent 70%)",
                }}
              />

              <div className="relative z-10">
                <div className="text-3xl mb-4">{stat.icon}</div>
                <CountUpNumber
                  target={stat.number}
                  suffix={stat.suffix}
                  isDecimal={stat.isDecimal}
                  inView={inView}
                />
                <p
                  className="text-base font-semibold mt-3 mb-1"
                  style={{ color: "var(--foreground)" }}
                >
                  {stat.label}
                </p>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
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
          <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>
            Trusted by innovative companies worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
            {["Acme Corp", "Figma Co", "DevCraft", "Stripe Labs", "Vercel Inc", "Linear HQ"].map(
              (company) => (
                <span
                  key={company}
                  className="text-sm font-bold tracking-widest uppercase"
                  style={{ color: "var(--text-muted)" }}
                >
                  {company}
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
