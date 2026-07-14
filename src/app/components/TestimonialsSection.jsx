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
    emoji: "👩‍💻",
    rating: 5,
    color: "#7c3aed",
  },
  {
    quote:
      "As a product manager, I've tried every tool on the market. Nothing comes close to the clarity Nexus provides. The analytics dashboard alone is worth ten times what we pay. Our stakeholder presentations went from dreaded to celebrated.",
    author: "James Okafor",
    role: "Head of Product",
    company: "Orbital Finance",
    emoji: "🧑‍💼",
    rating: 5,
    color: "#06b6d4",
  },
  {
    quote:
      "Our design team was drowning in async chaos. Nexus's real-time collaboration killed Figma + Slack + Jira context-switching for us. We're calmer, faster, and honestly just… happier. I'd give it 6 stars if I could.",
    author: "Mia Chen",
    role: "Lead Product Designer",
    company: "Phantom Studio",
    emoji: "🧑‍🎨",
    rating: 5,
    color: "#10b981",
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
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
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="py-28 px-6 relative overflow-hidden">
      {/* Background blob */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="badge mb-4">Testimonials</span>
          <h2 className="section-heading mb-5">
            Don't take our word for it
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>
            Hear from the teams that run on Nexus every day.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.author}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card p-8 flex flex-col relative overflow-hidden group"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              {/* Top gradient line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{
                  background: `linear-gradient(90deg, transparent, ${t.color}, transparent)`,
                }}
              />

              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${t.color}10 0%, transparent 60%)`,
                }}
              />

              <div className="relative z-10">
                <StarRating count={t.rating} />

                {/* Big quote */}
                <p
                  className="text-4xl font-serif leading-none mb-3"
                  style={{ color: t.color, opacity: 0.4 }}
                >
                  "
                </p>

                <p
                  className="text-sm leading-relaxed mb-6 flex-1"
                  style={{ color: "var(--foreground)", lineHeight: 1.8, opacity: 0.9 }}
                >
                  {t.quote}
                </p>

                {/* Author */}
                <footer className="flex items-center gap-3 mt-auto">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                    style={{ background: `${t.color}20`, border: `1px solid ${t.color}30` }}
                  >
                    {t.emoji}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.author}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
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
