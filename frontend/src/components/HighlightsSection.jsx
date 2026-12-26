import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { VIEWPORT_ONCE } from "../utils/animations";

const HIGHLIGHTS = [
  {
    badge: "Leadership & Delivery",
    title: "Hackathon Team Lead",
    metric: "100% On-Time Prototype",
    description:
      "Led a cross-functional student team to build the Bank Challan Filling Machine under strict hackathon deadlines—owning task delegation, requirement analysis, and integration.",
    accent: "#00f3ff",
  },
  {
    badge: "Fullstack Engineering",
    title: "End-to-End Web Systems",
    metric: "React + Django + MySQL",
    description:
      "Built responsive, database-backed web applications from scratch, pairing clean frontend interfaces with RESTful Python/Django backends and relational schemas.",
    accent: "#bc13fe",
  },
  {
    badge: "Academic Foundation",
    title: "B.E. Computer Science",
    metric: "8.33 CGPA (2027)",
    description:
      "Maintaining strong academic standing at Adhiparasakthi Engineering College while actively shipping practical, community-focused software such as MyBusstand.",
    accent: "#10b981",
  },
];

/**
 * HighlightsSection surfaces leadership, hackathon execution, and academic metrics
 * for rapid HR and hiring-manager scanning.
 */
export default function HighlightsSection() {
  return (
    <section id="highlights" className="portfolio-section">
      <SectionTitle
        number="02"
        title="Leadership & Impact"
        subtitle="Verified Execution, Teamwork & Credentials"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {HIGHLIGHTS.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
            style={{
              background: "rgba(8, 12, 22, 0.78)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderTop: `2px solid ${item.accent}`,
              borderRadius: "16px",
              padding: "24px",
              backdropFilter: "blur(12px)",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
              <span
                style={{
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: item.accent,
                }}
              >
                {item.badge}
              </span>
              <span
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: "white",
                  background: "rgba(255,255,255,0.06)",
                  padding: "3px 10px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                {item.metric}
              </span>
            </div>

            <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 800, color: "white" }}>
              {item.title}
            </h3>

            <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.65, color: "rgba(255,255,255,0.68)" }}>
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
