import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sounds } from "../utils/soundEffects";

/**
 * Interactive Case Study & System Architecture Modal for HR & Technical Reviewers.
 */
export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const techs = project.technologies
    ? project.technologies.split(",").map((t) => t.trim()).filter(Boolean)
    : [];

  const archSteps = project.architecture || [
    { layer: "Client / UI", detail: "Responsive HTML5, CSS3 & JavaScript interface" },
    { layer: "Application Logic", detail: "Core business logic, validation & state handling" },
    { layer: "Data / Delivery", detail: "Structured output & real-time user feedback" },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          background: "rgba(3, 5, 7, 0.85)",
          backdropFilter: "blur(12px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "clamp(12px, 3vw, 24px)",
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            sounds.playClick();
            onClose();
          }
        }}
      >
        <motion.div
          initial={{ scale: 0.94, y: 24, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.94, y: 24, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          style={{
            width: "100%",
            maxWidth: "780px",
            maxHeight: "90dvh",
            background: "#080d16",
            border: "1px solid rgba(0, 243, 255, 0.3)",
            borderRadius: "18px",
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65), 0 0 40px rgba(0, 243, 255, 0.12)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            color: "white",
          }}
        >
          {/* Modal Header */}
          <div
            style={{
              padding: "18px clamp(16px, 3vw, 28px)",
              background: "rgba(0, 243, 255, 0.05)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                <span
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#00f3ff",
                    background: "rgba(0, 243, 255, 0.1)",
                    border: "1px solid rgba(0, 243, 255, 0.25)",
                    padding: "3px 10px",
                    borderRadius: "9999px",
                  }}
                >
                  {project.role || "Fullstack Developer"}
                </span>
                {project.date && (
                  <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.45)", fontWeight: 600 }}>
                    {project.date}
                  </span>
                )}
              </div>
              <h2 style={{ margin: 0, fontSize: "clamp(1.15rem, 3vw, 1.5rem)", fontWeight: 800, color: "white" }}>
                {project.title}
              </h2>
            </div>

            <button
              onClick={() => {
                sounds.playClick();
                onClose();
              }}
              aria-label="Close case study"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "white",
                borderRadius: "8px",
                padding: "6px 12px",
                cursor: "pointer",
                fontSize: "0.85rem",
                flexShrink: 0,
              }}
            >
              ✕
            </button>
          </div>

          {/* Modal Body */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "clamp(18px, 3vw, 28px)",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            {/* Problem & Solution Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "14px" }}>
              <div
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <div style={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.16em", color: "#f59e0b", textTransform: "uppercase", marginBottom: "8px" }}>
                  01. Problem Statement
                </div>
                <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.65, color: "rgba(255,255,255,0.78)" }}>
                  {project.problem || project.description}
                </p>
              </div>

              <div
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <div style={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.16em", color: "#00f3ff", textTransform: "uppercase", marginBottom: "8px" }}>
                  02. Engineering Solution
                </div>
                <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.65, color: "rgba(255,255,255,0.78)" }}>
                  {project.solution || project.description}
                </p>
              </div>
            </div>

            {/* Impact & Key Outcomes */}
            {project.impact && (
              <div
                style={{
                  background: "rgba(16, 185, 129, 0.06)",
                  border: "1px solid rgba(16, 185, 129, 0.25)",
                  borderRadius: "12px",
                  padding: "16px",
                }}
              >
                <div style={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.16em", color: "#10b981", textTransform: "uppercase", marginBottom: "6px" }}>
                  03. Impact &amp; Results
                </div>
                <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.65, color: "rgba(255,255,255,0.86)" }}>
                  {project.impact}
                </p>
              </div>
            )}

            {/* System Architecture Flow */}
            <div>
              <div style={{ fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.16em", color: "#bc13fe", textTransform: "uppercase", marginBottom: "10px" }}>
                System Architecture Flow
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "10px" }}>
                {archSteps.map((step, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: "rgba(188, 19, 254, 0.06)",
                      border: "1px solid rgba(188, 19, 254, 0.25)",
                      borderRadius: "10px",
                      padding: "12px 14px",
                      position: "relative",
                    }}
                  >
                    <div style={{ fontSize: "0.68rem", fontWeight: 800, color: "#bc13fe", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "4px" }}>
                      Step {idx + 1} • {step.layer}
                    </div>
                    <div style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.78)", lineHeight: 1.45 }}>
                      {step.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <div style={{ fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.16em", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", marginBottom: "8px" }}>
                Technologies Used
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {techs.map((t, i) => (
                  <span key={i} className="project-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action Links */}
          <div
            style={{
              padding: "14px clamp(16px, 3vw, 28px)",
              background: "rgba(255,255,255,0.02)",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: "10px",
            }}
          >
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ padding: "8px 18px", fontSize: "0.78rem" }}
              >
                View Source on GitHub ↗
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: "8px 18px", fontSize: "0.78rem" }}
              >
                Open Live Demo ↗
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
