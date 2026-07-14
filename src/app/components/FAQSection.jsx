"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "Is Nexus really free for small teams?",
    answer:
      "Yes! Our Free plan supports up to 5 users with unlimited projects, 5GB storage, and access to core features including real-time collaboration, basic analytics, and 20+ integrations. No credit card required. We believe every team deserves great tools, regardless of budget.",
  },
  {
    question: "How does the AI assistant actually work?",
    answer:
      "Nexus AI is powered by a proprietary large language model trained on project management best practices and your anonymized workspace patterns. It learns your team's rhythm over time and surfaces suggestions like optimal task assignments, deadline risks, and sprint capacity — without ever exposing private data.",
  },
  {
    question: "Can I migrate my existing data from Jira or Linear?",
    answer:
      "Absolutely. We support one-click imports from Jira, Linear, Asana, Trello, Monday.com, and GitHub Projects. Your projects, tasks, assignees, comments, and attachments all come across cleanly. Most migrations complete in under 10 minutes, and we offer free concierge migration support for teams over 20 users.",
  },
  {
    question: "What does your security look like?",
    answer:
      "Nexus is SOC 2 Type II certified and GDPR compliant. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We support SSO via SAML 2.0, SCIM provisioning, IP allowlisting, and full audit logs. Our infrastructure runs on AWS with multi-region redundancy, and we maintain 99.99% uptime SLA on paid plans.",
  },
  {
    question: "Do you support custom integrations and API access?",
    answer:
      "Yes. Every paid plan includes full REST and GraphQL API access with generous rate limits. We also offer webhooks, a public SDK for TypeScript and Python, and a developer marketplace where you can publish or install third-party integrations. Our API documentation is beloved by developers — seriously, check it out.",
  },
  {
    question: "What happens to my data if I cancel?",
    answer:
      "You always own your data. If you cancel, you have 30 days to export everything in standard formats (CSV, JSON, or via API). After 30 days, data is permanently deleted from our servers. We'll never hold your data hostage or make exporting difficult — it's your work.",
  },
];

function AccordionItem({ faq, index, isOpen, onToggle }) {
  return (
    <div className="accordion-item">
      <button
        className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-[inherit]"
        onClick={onToggle}
        aria-expanded={isOpen}
        id={`faq-btn-${index}`}
        aria-controls={`faq-answer-${index}`}
      >
        <span
          className="text-sm md:text-base font-semibold"
          style={{ color: isOpen ? "var(--accent-light)" : "var(--foreground)" }}
        >
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
          style={{
            background: isOpen ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.05)",
            border: `1px solid ${isOpen ? "rgba(124,58,237,0.4)" : "rgba(255,255,255,0.08)"}`,
            color: isOpen ? "var(--accent-light)" : "var(--text-muted)",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" d="M12 5v14M5 12h14" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-answer-${index}`}
            role="region"
            aria-labelledby={`faq-btn-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p
              className="px-6 pb-6 text-sm leading-relaxed"
              style={{ color: "var(--text-muted)", lineHeight: 1.8 }}
            >
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-28 px-6">
      <div className="max-w-4xl mx-auto" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="badge mb-4">FAQ</span>
          <h2 className="section-heading mb-5">
            Questions? We've got{" "}
            <span className="gradient-text">answers</span>
          </h2>
          <p className="text-lg" style={{ color: "var(--text-muted)" }}>
            Can't find what you need?{" "}
            <a
              href="#"
              className="underline transition-colors duration-200"
              style={{ color: "var(--accent-light)" }}
            >
              Chat with our team
            </a>
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-3"
        >
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
