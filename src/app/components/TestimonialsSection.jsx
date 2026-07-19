"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const testimonials = [
  {
    quote:
      "Nexus completely transformed how our engineering team operates. Sprint planning used to take half a day — now it's 30 minutes max, and the AI suggestions are eerily accurate. We shipped 40% more features in Q3 than Q2.",
    author: "Elena Vasquez",
    role: "VP of Engineering",
    company: "Synthwave Labs",
    initials: "EV",
    rating: 5,
    color: "#7c3aed",
    bg: "rgba(124, 58, 237, 0.12)",
  },
  {
    quote:
      "As a product manager, I've tried every tool on the market. Nothing comes close to the clarity Nexus provides. The analytics dashboard alone is worth ten times what we pay. Our stakeholder presentations went from dreaded to celebrated.",
    author: "James Okafor",
    role: "Head of Product",
    company: "Orbital Finance",
    initials: "JO",
    rating: 5,
    color: "#06b6d4",
    bg: "rgba(6, 182, 212, 0.12)",
  },
  {
    quote:
      "Our design team was drowning in async chaos. Nexus's real-time collaboration killed Figma + Slack + Jira context-switching for us. We're calmer, faster, and honestly just… happier. I'd give it 6 stars if I could.",
    author: "Mia Chen",
    role: "Lead Product Designer",
    company: "Phantom Studio",
    initials: "MC",
    rating: 5,
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.12)",
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill={i < count ? "#f59e0b" : "none"}
          stroke="#f59e0b"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="py-28 px-6 relative overflow-hidden">
      {/* Background blob */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 pointer-events-none"
        style={{
          width: "700px",
          height: "700px",
          background: "radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 65%)",
          borderRadius: "50%",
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
          <span className="badge mb-5">Testimonials</span>
          <h2
            className="font-black mb-5"
            style={{
              fontSize: "clamp(1.9rem, 4vw, 3rem)",
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              color: "#e8e8f5",
            }}
          >
            Don't take our word for it
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#7777aa" }}>
            Hear from the teams that run on Nexus every day.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.author}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="relative overflow-hidden group flex flex-col"
              style={{
                borderRadius: "1rem",
                background: "rgba(18, 19, 31, 0.7)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.07)",
                padding: "2rem",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = `1px solid ${t.color}35`;
                e.currentTarget.style.boxShadow = `0 0 40px ${t.color}20, 0 20px 60px rgba(0,0,0,0.3)`;
                e.currentTarget.style.transform = "translateY(-5px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {/* Gradient top border */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background: `linear-gradient(90deg, transparent, ${t.color}, transparent)`,
                }}
              />

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${t.color}12 0%, transparent 55%)`,
                  borderRadius: "1rem",
                }}
              />

              <div className="relative z-10 flex flex-col h-full">
                <StarRating count={t.rating} />

                {/* Large quote mark */}
                <div
                  className="text-5xl font-serif leading-none mb-2"
                  style={{ color: t.color, opacity: 0.35, lineHeight: 1 }}
                >
                  "
                </div>

                <p
                  className="text-sm leading-relaxed flex-1 mb-6"
                  style={{ color: "#c4c4d8", lineHeight: 1.8 }}
                >
                  {t.quote}
                </p>

                {/* Author */}
                <footer className="flex items-center gap-3 mt-auto">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${t.color}cc, ${t.color}80)`,
                      boxShadow: `0 0 14px ${t.color}40`,
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "#e2e2f0" }}>
                      {t.author}
                    </p>
                    <p className="text-xs" style={{ color: "#6666a0" }}>
                      {t.role} · {t.company}
                    </p>
                  </div>
                </footer>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
