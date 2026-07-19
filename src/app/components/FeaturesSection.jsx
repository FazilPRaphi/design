"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          d="M9.663 17h4.673M12 3v1m6.364 1.636-.707.707M21 12h-1M4 12H3m3.343-5.657-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "AI-Powered Workflows",
    description:
      "Let our intelligent engine suggest task prioritization, surface blockers early, and automate repetitive steps — so your team focuses on what matters.",
    color: "#7c3aed",
    bg: "rgba(124, 58, 237, 0.12)",
    border: "rgba(124, 58, 237, 0.25)",
    glow: "rgba(124, 58, 237, 0.18)",
    featured: true,
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Real-time Collaboration",
    description:
      "Presence indicators, live cursors, and instant sync mean your team is always on the same page — regardless of timezone or location.",
    color: "#06b6d4",
    bg: "rgba(6, 182, 212, 0.1)",
    border: "rgba(6, 182, 212, 0.22)",
    glow: "rgba(6, 182, 212, 0.15)",
    featured: true,
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Insightful Analytics",
    description:
      "Beautiful, actionable dashboards that turn your project data into strategic insights. Track velocity, predict deadlines, and spot risks before they hit.",
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.1)",
    border: "rgba(16, 185, 129, 0.2)",
    glow: "rgba(16, 185, 129, 0.15)",
    featured: false,
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Smart Automations",
    description:
      "Build no-code automation flows in minutes. From Slack alerts to GitHub PRs, connect your stack and eliminate manual handoffs forever.",
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.1)",
    border: "rgba(245, 158, 11, 0.2)",
    glow: "rgba(245, 158, 11, 0.15)",
    featured: false,
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified. End-to-end encryption, SSO, role-based access controls, and audit logs. Your data is always safe with us.",
    color: "#ec4899",
    bg: "rgba(236, 72, 153, 0.1)",
    border: "rgba(236, 72, 153, 0.2)",
    glow: "rgba(236, 72, 153, 0.15)",
    featured: false,
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
    title: "150+ Integrations",
    description:
      "Jira, GitHub, Figma, Notion, Slack, Linear and more. Nexus fits into your existing workflow — not the other way around.",
    color: "#8b5cf6",
    bg: "rgba(139, 92, 246, 0.1)",
    border: "rgba(139, 92, 246, 0.2)",
    glow: "rgba(139, 92, 246, 0.15)",
    featured: false,
  },
];

function FeatureCard({ feature, index, isFeatured }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative overflow-hidden cursor-default"
      style={{
        borderRadius: "1rem",
        background: "rgba(18, 19, 31, 0.7)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.07)",
        padding: isFeatured ? "2rem" : "1.5rem",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.border = `1px solid ${feature.border}`;
        e.currentTarget.style.boxShadow = `0 0 40px ${feature.glow}, 0 20px 60px rgba(0,0,0,0.3)`;
        e.currentTarget.style.transform = "translateY(-6px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Hover background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[1rem]"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${feature.glow} 0%, transparent 65%)`,
        }}
      />

      {/* Icon */}
      <div
        className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
        style={{
          background: feature.bg,
          border: `1px solid ${feature.border}`,
          color: feature.color,
          boxShadow: `0 0 0 0 ${feature.color}00`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 0 16px ${feature.glow}`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = `0 0 0 0 ${feature.color}00`;
        }}
      >
        {feature.icon}
      </div>

      <h3 className="text-base font-semibold mb-2.5 relative" style={{ color: "#e8e8f5" }}>
        {feature.title}
      </h3>
      <p className="text-sm leading-relaxed relative" style={{ color: "#7777aa", lineHeight: 1.7 }}>
        {feature.description}
      </p>

      {/* Learn more arrow */}
      <div
        className="mt-5 flex items-center gap-1 text-xs font-semibold relative transition-all duration-200 group-hover:gap-2"
        style={{ color: feature.color }}
      >
        Learn more
        <svg
          width="13"
          height="13"
          fill="none"
          viewBox="0 0 24 24"
          className="transition-transform duration-200 group-hover:translate-x-1"
        >
          <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
        </svg>
      </div>
    </motion.article>
  );
}

export default function FeaturesSection() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });

  const featuredFeatures = features.filter((f) => f.featured);
  const regularFeatures = features.filter((f) => !f.featured);

  return (
    <section id="features" className="py-28 px-6 relative overflow-hidden">
      {/* Background radial glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "800px",
          height: "600px",
          background: "radial-gradient(ellipse, rgba(124,58,237,0.07) 0%, transparent 65%)",
          borderRadius: "50%",
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="badge mb-5">Features</span>
          <h2
            className="font-black mb-5"
            style={{
              fontSize: "clamp(1.9rem, 4vw, 3rem)",
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              color: "#e8e8f5",
            }}
          >
            Everything your team needs
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa 0%, #67e8f9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              in one place
            </span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#7777aa" }}>
            Stop juggling a dozen tools. Nexus is the all-in-one platform that
            grows with your team.
          </p>
        </motion.div>

        {/* Featured cards — top row, 2 wide */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          {featuredFeatures.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} isFeatured={true} />
          ))}
        </div>

        {/* Regular cards — bottom row, 4 wide */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {regularFeatures.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i + 2} isFeatured={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
