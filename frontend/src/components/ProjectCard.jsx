import React, { useState } from "react";
import { motion } from "framer-motion";
import { projectCardVariants, VIEWPORT_ONCE } from "../utils/animations";

const ProjectCard = ({ project, index, onSelect, recruiterMode = false }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (recruiterMode || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  const techs = project.technologies
    ? project.technologies.split(",").map((t) => t.trim()).filter(Boolean)
    : [];

  return (
    <motion.div
      variants={projectCardVariants}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: "transform 0.18s ease",
      }}
      className="project-card"
    >
      {/* Animated shimmer border on hover */}
      <div className="project-shimmer" />

      {/* Glowing accent line at top — animates in with card */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ delay: 0.2 + index * 0.18, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: index % 2 === 0
            ? "linear-gradient(90deg, #00f3ff, #bc13fe)"
            : "linear-gradient(90deg, #bc13fe, #f59e0b)",
          transformOrigin: "left",
          borderRadius: "24px 24px 0 0",
        }}
      />

      <span className="project-number">0{index + 1}</span>

      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <h3
            className="project-title"
            style={{
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              transition: "color 0.2s",
            }}
          >
            <span>{project.title}</span>
            <span style={{ color: "#00f3ff", fontSize: "1.1rem" }}>↗</span>
          </h3>
        </a>
      ) : (
        <h3 className="project-title">{project.title}</h3>
      )}

      <p className="project-desc">{project.description}</p>

      {/* Tags stagger in */}
      <div className="project-tags" style={{ marginBottom: "18px" }}>
        {techs.slice(0, 6).map((t, i) => (
          <motion.span
            key={i}
            className="project-tag"
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              delay: 0.4 + index * 0.18 + i * 0.06,
              duration: 0.35,
              ease: [0.34, 1.56, 0.64, 1],
            }}
          >
            {t}
          </motion.span>
        ))}
      </div>

      {/* Action Bar: Case Study + Links */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginTop: "auto", paddingTop: "8px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        {onSelect && (
          <button
            onClick={() => onSelect(project)}
            style={{
              background: "rgba(0, 243, 255, 0.1)",
              border: "1px solid rgba(0, 243, 255, 0.35)",
              color: "#00f3ff",
              padding: "6px 14px",
              borderRadius: "8px",
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Case Study &amp; Architecture
          </button>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: "0.76rem",
              fontWeight: 600,
              textDecoration: "none",
              padding: "6px 10px",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.14)",
            }}
          >
            GitHub ↗
          </a>
        )}
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#10b981",
              fontSize: "0.76rem",
              fontWeight: 600,
              textDecoration: "none",
              padding: "6px 10px",
              borderRadius: "8px",
              border: "1px solid rgba(16, 185, 129, 0.35)",
            }}
          >
            Live Demo ↗
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
