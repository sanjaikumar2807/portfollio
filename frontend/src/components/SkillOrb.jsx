import React from "react";
import { motion } from "framer-motion";
import { skillOrbVariants, VIEWPORT_ONCE } from "../utils/animations";

const categoryColors = {
  Frontend:  "#00f3ff",
  Backend:   "#bc13fe",
  Database:  "#f59e0b",
  Tools:     "#10b981",
  Language:  "#ef4444",
  Framework: "#6366f1",
  default:   "#ffffff",
};

const SkillOrb = ({ skill, index }) => {
  const color = categoryColors[skill.category] || categoryColors.default;

  return (
    <motion.div
      className="skill-orb"
      style={{ "--orb-color": color }}
      variants={skillOrbVariants}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      whileHover={{
        scale: 1.1,
        y: -8,
        rotate: 2,
        transition: { duration: 0.22, ease: [0.34, 1.56, 0.64, 1] },
      }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="skill-orb-inner">
        <span className="skill-orb-name">{skill.name}</span>
        <span className="skill-orb-cat">{skill.category}</span>
      </div>
    </motion.div>
  );
};

export default SkillOrb;
