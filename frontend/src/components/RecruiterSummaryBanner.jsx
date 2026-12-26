import React, { useState } from "react";
import { motion } from "framer-motion";

/**
 * Executive Quick-View Banner displayed when Recruiter Mode is enabled.
 * Provides 30-second HR scannability: role target, core stack, education, and 1-click actions.
 */
export default function RecruiterSummaryBanner({ profile, onOpenResume, onDisable }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    const email = profile?.email || "sanjaikumar1135@gmail.com";
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        position: "relative",
        zIndex: 10,
        maxWidth: "1200px",
        margin: "84px auto -24px",
        padding: "0 clamp(16px, 4vw, 36px)",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, rgba(10, 18, 32, 0.96), rgba(13, 25, 45, 0.96))",
          border: "1px solid rgba(0, 243, 255, 0.4)",
          borderRadius: "16px",
          padding: "20px 24px",
          boxShadow: "0 12px 36px rgba(0, 0, 0, 0.45)",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                background: "#10b981",
                color: "#030712",
                fontSize: "0.68rem",
                fontWeight: 800,
                padding: "3px 10px",
                borderRadius: "9999px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Recruiter Quick-View Active
            </span>
            <span style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.65)" }}>
              3D effects &amp; animations simplified for fast evaluation
            </span>
          </div>

          <button
            onClick={onDisable}
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "rgba(255,255,255,0.75)",
              fontSize: "0.75rem",
              fontWeight: 600,
              padding: "4px 12px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Switch to Interactive View
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "12px",
            padding: "12px 0",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div>
            <div style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.12em" }}>Target Role</div>
            <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "white", marginTop: "2px" }}>Fullstack / Python Web Developer</div>
          </div>
          <div>
            <div style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.12em" }}>Education</div>
            <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "white", marginTop: "2px" }}>B.E. CSE (CGPA 8.33 • 2027)</div>
          </div>
          <div>
            <div style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.12em" }}>Core Stack</div>
            <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#00f3ff", marginTop: "2px" }}>Python, React, Django, MySQL</div>
          </div>
          <div>
            <div style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.12em" }}>Location</div>
            <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "white", marginTop: "2px" }}>{profile?.location || "Ramapuram, Tamil Nadu"}</div>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
          <button
            onClick={onOpenResume}
            className="btn-primary"
            style={{ padding: "8px 18px", fontSize: "0.78rem" }}
          >
            📄 View / Print ATS Resume
          </button>
          <button
            onClick={copyEmail}
            className="btn-ghost"
            style={{ padding: "8px 18px", fontSize: "0.78rem" }}
          >
            {copied ? "✓ Email Copied!" : "📋 Copy Email"}
          </button>
          <a
            href={profile?.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
            style={{ padding: "8px 18px", fontSize: "0.78rem" }}
          >
            LinkedIn Profile ↗
          </a>
        </div>
      </div>
    </motion.div>
  );
}
