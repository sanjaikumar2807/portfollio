import React from "react";
import { motion } from "framer-motion";
import {
  sectionNumberVariants,
  sectionSubtitleVariants,
  sectionTitleVariants,
  sectionUnderlineVariants,
  VIEWPORT_ONCE,
} from "../utils/animations";

const SectionTitle = ({ number, title, subtitle }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={VIEWPORT_ONCE}
    className="section-title-wrapper"
  >
    {/* Section number — pops in with spring bounce */}
    <motion.span
      variants={sectionNumberVariants}
      style={{
        display: "inline-block",
        fontSize: "clamp(0.6rem, 1.4vw, 0.68rem)",
        fontWeight: 800,
        color: "rgba(0, 243, 255, 0.45)",
        letterSpacing: "0.35em",
        textTransform: "uppercase",
        marginBottom: "6px",
        fontFamily: "'Outfit', monospace",
      }}
    >
      {number}
    </motion.span>

    {/* Subtitle — expands letter-spacing */}
    <motion.p
      variants={sectionSubtitleVariants}
      style={{
        fontSize: "clamp(0.68rem, 1.6vw, 0.74rem)",
        fontWeight: 700,
        textTransform: "uppercase",
        color: "#00f3ff",
        marginBottom: "10px",
        marginTop: "2px",
      }}
    >
      {subtitle}
    </motion.p>

    {/* Main title — rises with skew wipe */}
    <div style={{ overflow: "hidden" }}>
      <motion.h2
        variants={sectionTitleVariants}
        className="section-title"
        style={{ transformOrigin: "bottom" }}
      >
        {title}
      </motion.h2>
    </div>

    {/* Underline — scales in from left */}
    <motion.div
      variants={sectionUnderlineVariants}
      className="section-underline"
      style={{ transformOrigin: "left" }}
    />
  </motion.div>
);

export default SectionTitle;
