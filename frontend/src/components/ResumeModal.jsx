import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sounds } from "../utils/soundEffects";

export default function ResumeModal({ isOpen, onClose, profile, skills, projects, education }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    sounds.playSuccess();
    window.print();
  };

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
          background: "rgba(0, 0, 0, 0.8)",
          backdropFilter: "blur(12px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "clamp(10px, 3vw, 20px)",
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            sounds.playClick();
            onClose();
          }
        }}
      >
        <motion.div
          initial={{ scale: 0.9, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 30 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          style={{
            width: "100%",
            maxWidth: "820px",
            maxHeight: "clamp(450px, 90dvh, 850px)",
            background: "#070c14",
            border: "1px solid rgba(0, 243, 255, 0.4)",
            borderRadius: "16px",
            boxShadow: "0 0 50px rgba(0, 243, 255, 0.25)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            color: "white",
          }}
        >
          {/* Header Action Bar */}
          <div
            style={{
              padding: "14px clamp(14px, 3vw, 24px)",
              background: "rgba(0, 243, 255, 0.06)",
              borderBottom: "1px solid rgba(0, 243, 255, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "1.1rem" }}>📄</span>
              <span style={{ fontWeight: 800, letterSpacing: "0.15em", color: "#00f3ff", fontSize: "0.85rem", textTransform: "uppercase" }}>
                CV Preview
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <button
                onClick={handlePrint}
                style={{
                  background: "linear-gradient(135deg, #00f3ff, #0077ff)",
                  border: "none",
                  padding: "6px 14px",
                  borderRadius: "6px",
                  color: "#030712",
                  fontWeight: 700,
                  fontSize: "0.78rem",
                  letterSpacing: "0.1em",
                  cursor: "pointer",
                }}
              >
                PRINT / SAVE PDF 📥
              </button>
              <button
                onClick={() => {
                  sounds.playClick();
                  onClose();
                }}
                style={{
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "white",
                  borderRadius: "6px",
                  padding: "6px 12px",
                  cursor: "pointer",
                  fontSize: "0.8rem",
                }}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Resume Printable Body (Clean ATS-Friendly White-Paper Sheet) */}
          <div
            id="printable-resume"
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "clamp(20px, 4vw, 36px) clamp(16px, 4vw, 40px)",
              display: "flex",
              flexDirection: "column",
              gap: "22px",
              fontFamily: "'Space Grotesk', sans-serif",
              background: "#ffffff",
              color: "#111827",
            }}
          >
            {/* Top Identity */}
            <div style={{ borderBottom: "2px solid #e5e7eb", paddingBottom: "16px" }}>
              <h1 style={{ fontSize: "clamp(1.5rem, 5vw, 2.1rem)", fontWeight: 900, letterSpacing: "-0.02em", margin: "0 0 4px 0", color: "#0f172a" }}>
                {profile?.name || "SANJAIKUMAR S"}
              </h1>
              <p style={{ fontSize: "0.98rem", fontWeight: 600, color: "#0284c7", margin: "0 0 10px 0" }}>
                Fullstack Web Developer • Python, React &amp; Django
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontSize: "0.82rem", color: "#4b5563" }}>
                <span>📍 {profile?.location || "Ramapuram, Tamil Nadu"}</span>
                <span>✉️ {profile?.email || "sanjaikumar1135@gmail.com"}</span>
                <span>📞 {profile?.phone || "+91 8015501005"}</span>
                {profile?.github && <span>🔗 <a href={profile.github} target="_blank" rel="noreferrer" style={{ color: "#0284c7", fontWeight: 600 }}>GitHub</a></span>}
                {profile?.linkedin && <span>💼 <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ color: "#0284c7", fontWeight: 600 }}>LinkedIn</a></span>}
              </div>
            </div>

            {/* Summary */}
            <div>
              <h3 style={{ fontSize: "0.78rem", fontWeight: 800, color: "#0284c7", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "6px" }}>
                Professional Summary
              </h3>
              <p style={{ fontSize: "0.9rem", lineHeight: 1.65, color: "#374151", margin: 0 }}>
                {profile?.summary}
              </p>
            </div>

            {/* Core Skills */}
            <div>
              <h3 style={{ fontSize: "0.78rem", fontWeight: 800, color: "#0284c7", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "10px" }}>
                Technical Skills
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {(skills && skills.length > 0
                  ? skills.map((s) => s.name)
                  : ["Python", "JavaScript (ES6+)", "React.js", "Django", "MySQL", "HTML5", "CSS3", "Tailwind CSS", "Git & GitHub"]
                ).map((sk) => (
                  <span
                    key={sk}
                    style={{
                      background: "#f1f5f9",
                      border: "1px solid #cbd5e1",
                      padding: "4px 12px",
                      borderRadius: "9999px",
                      fontSize: "0.78rem",
                      color: "#0f172a",
                      fontWeight: 600,
                    }}
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Featured Projects */}
            <div>
              <h3 style={{ fontSize: "0.78rem", fontWeight: 800, color: "#0284c7", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "12px" }}>
                Key Engineering Projects
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {(projects && projects.length > 0 ? projects : []).map((proj, idx) => (
                  <div key={idx} style={{ background: "#f8fafc", padding: "14px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", marginBottom: "4px" }}>
                      <span style={{ fontWeight: 800, fontSize: "0.94rem", color: "#0f172a" }}>{proj.title}</span>
                      <span style={{ fontSize: "0.74rem", color: "#64748b", fontWeight: 600 }}>{proj.role || proj.date || "Project"}</span>
                    </div>
                    <p style={{ fontSize: "0.84rem", color: "#374151", margin: "0 0 6px 0", lineHeight: 1.55 }}>
                      {proj.description}
                    </p>
                    <div style={{ fontSize: "0.75rem", color: "#0284c7", fontWeight: 600 }}>Tech: {proj.technologies}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            {education && education.length > 0 && (
              <div>
                <h3 style={{ fontSize: "0.78rem", fontWeight: 800, color: "#0284c7", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "10px" }}>
                  Education
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {education.map((edu, idx) => (
                    <div key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.86rem" }}>
                      <div>
                        <div style={{ fontWeight: 700, color: "#0f172a" }}>{edu.degree}</div>
                        <div style={{ fontSize: "0.78rem", color: "#64748b" }}>{edu.institution}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ color: "#0284c7", fontWeight: 700 }}>{edu.cgpa ? `CGPA / Score: ${edu.cgpa}` : ""}</div>
                        <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{edu.year}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
