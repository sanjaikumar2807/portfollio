import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Scene3D from "./components/Scene3D";
import Cursor from "./components/Cursor";
import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import SectionTitle from "./components/SectionTitle";
import SkillOrb from "./components/SkillOrb";
import ProjectCard from "./components/ProjectCard";
import Skills3DOrbit from "./components/Skills3DOrbit";
import TerminalModal from "./components/TerminalModal";
import ContactSection from "./components/ContactSection";
import ResumeModal from "./components/ResumeModal";
import ProjectModal from "./components/ProjectModal";
import HighlightsSection from "./components/HighlightsSection";
import RecruiterSummaryBanner from "./components/RecruiterSummaryBanner";
import { sounds } from "./utils/soundEffects";
import {
  aboutLeftVariants,
  aboutRightVariants,
  eduCardVariants,
  statBadgeVariants,
  footerVariants,
  VIEWPORT_ONCE,
} from "./utils/animations";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

const DEFAULT_PROFILE = {
  name: "SANJAIKUMAR S",
  email: "sanjaikumar1135@gmail.com",
  phone: "+91 8015501005",
  location: "Ramapuram, Tamil Nadu",
  summary: "Aspiring web developer with a strong foundation in Python, HTML, CSS, JavaScript, and MySQL, focused on building practical, user-friendly web applications. Experienced in end-to-end project development through personal and hackathon projects, including a real-time bus tracking platform and an automated bank challan system. Proven ability to lead a technical team under deadline pressure, with hands-on exposure to requirement analysis and rapid prototyping.",
  github: "https://github.com/sanjaikumar2807",
  linkedin: "https://www.linkedin.com/in/sanjai-kumar-71b78a326/",
};

const DEFAULT_EDUCATION = [
  {
    institution: "Adhiparasakthi Engineering College, Melmaruvathur",
    degree: "B.E. Computer Science and Engineering",
    cgpa: "8.33",
    year: "Expected 2027",
  },
  {
    institution: "Kingston Matric Hr. Sec. School, Vandavasi",
    degree: "Higher Secondary Certificate (HSC)",
    cgpa: "76%",
    year: "2023",
  },
  {
    institution: "Sendhamizh Matric Hr. Sec. School, Kilkodungalur",
    degree: "Secondary School Leaving Certificate (SSLC)",
    cgpa: "",
    year: "2021",
  }
];

const DEFAULT_SKILLS = [
  { name: "Python", category: "Backend", proficiency: 85 },
  { name: "JavaScript", category: "Frontend", proficiency: 85 },
  { name: "React.js", category: "Frontend", proficiency: 80 },
  { name: "Django", category: "Backend", proficiency: 75 },
  { name: "MySQL", category: "Database", proficiency: 80 },
  { name: "HTML5", category: "Frontend", proficiency: 92 },
  { name: "CSS3", category: "Frontend", proficiency: 88 },
  { name: "Tailwind CSS", category: "Framework", proficiency: 82 },
  { name: "Git & GitHub", category: "Tools", proficiency: 80 },
];

const DEFAULT_PROJECTS = [
  {
    title: "MyBusstand — Real-Time Bus Tracking Web App",
    role: "Lead Frontend & Logic Developer",
    date: "2024",
    description: "Developed a web application that helps users in villages and towns track real-time bus arrival information. Designed a user-friendly, responsive interface and implemented live bus route tracking to reduce commuter waiting time.",
    problem: "Commuters in towns and rural areas lacked reliable visibility into bus arrival times, causing long, unpredictable waits at stops.",
    solution: "Built a mobile-first, responsive web interface with live route lookup and estimated arrival tracking tailored for low-bandwidth commuter use.",
    impact: "Simplified daily transit planning for regional commuters with an intuitive, zero-install browser experience.",
    architecture: [
      { layer: "Responsive UI", detail: "Mobile-first HTML5 & CSS3 commuter interface" },
      { layer: "Route Engine", detail: "JavaScript state & live schedule/route matching" },
      { layer: "Transit View", detail: "Real-time stop arrival ETA & route status display" },
    ],
    technologies: "HTML, CSS, JavaScript",
    github: "https://github.com/sanjaikumar2807",
    link: "https://mybusstand.onrender.com",
  },
  {
    title: "Bank Challan Filling Machine — Hackathon Project",
    role: "Hackathon Team Lead & Backend Developer",
    date: "2026",
    description: "Built an automated system to digitally fill bank challans, reducing manual effort and human error. Led a team during the hackathon, managing task distribution and delivering a working prototype within the deadline.",
    problem: "Manual paper bank challan filling is slow, repetitive, and prone to handwriting or calculation mistakes.",
    solution: "Engineered a guided digital form and automated challan-generation workflow using Python, HTML, and CSS, coordinating a multi-person team under hackathon time constraints.",
    impact: "Delivered a working end-to-end prototype within the hackathon deadline, cutting entry errors and speeding up form generation.",
    architecture: [
      { layer: "Input UI", detail: "Clean HTML/CSS form with client-side field validation" },
      { layer: "Python Core", detail: "Automated formatting, calculation & challan generation" },
      { layer: "Print / Export", detail: "Structured, ready-to-submit digital challan output" },
    ],
    technologies: "Python, HTML, CSS",
    github: "https://github.com/sanjaikumar2807",
    link: "https://bankchallandigit.onrender.com/",
  }
];

function App() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [skills, setSkills] = useState(DEFAULT_SKILLS);
  const [education, setEducation] = useState(DEFAULT_EDUCATION);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [recruiterMode, setRecruiterMode] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, prRes, sRes, eRes] = await Promise.all([
          axios.get(`${API_BASE}/profile/`),
          axios.get(`${API_BASE}/projects/`),
          axios.get(`${API_BASE}/skills/`),
          axios.get(`${API_BASE}/education/`),
        ]);
        if (pRes.data && !pRes.data.error) setProfile(pRes.data);
        if (prRes.data && prRes.data.length > 0) {
          setProjects(
            prRes.data.map((proj, idx) => {
              const fallback = DEFAULT_PROJECTS[idx] || {};
              return {
                ...fallback,
                ...proj,
                link: proj.link || fallback.link,
                github: proj.github || fallback.github,
              };
            })
          );
        }
        if (sRes.data && sRes.data.length > 0) setSkills(sRes.data);
        if (eRes.data && eRes.data.length > 0) setEducation(eRes.data);
      } catch (err) {
        console.warn("Backend API unavailable, using fallback:", err);
      }
    };
    fetchData();
  }, []);

  const progressBarRef = React.useRef(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const el = document.documentElement;
          const total = el.scrollHeight - el.clientHeight;
          const progress = total > 0 ? (el.scrollTop / total) * 100 : 0;
          if (progressBarRef.current) {
            progressBarRef.current.style.width = `${progress}%`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        color: "white",
        backgroundColor: "#030507",
      }}
    >
      {/* Modern Engineering Grid & Subtle Ambient Gradient */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(ellipse at top, rgba(13, 24, 44, 0.72) 0%, rgba(3, 5, 7, 0.96) 75%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      {/* Zero-Overhead Scroll Progress Bar */}
      <div ref={progressBarRef} className="scroll-progress" style={{ width: "0%" }} />

      {/* Custom Cursor (disabled in Recruiter Mode) */}
      {!recruiterMode && <Cursor />}

      {/* 3D Scene (disabled in Recruiter Mode) */}
      {!recruiterMode && <Scene3D />}

      {/* Top Navbar */}
      <NavBar
        name={profile.name}
        onOpenResume={() => setIsResumeOpen(true)}
        recruiterMode={recruiterMode}
        onToggleRecruiterMode={() => setRecruiterMode((prev) => !prev)}
      />

      {/* Recruiter Quick-View Executive Summary */}
      {recruiterMode && (
        <RecruiterSummaryBanner
          profile={profile}
          onOpenResume={() => setIsResumeOpen(true)}
          onDisable={() => setRecruiterMode(false)}
        />
      )}

      {/* Hero Section */}
      <HeroSection profile={profile} />

      {/* ===== ABOUT + EDUCATION ===== */}
      <section id="about" className="portfolio-section">
        <SectionTitle number="01" title="About Me" subtitle="The Person Behind the Code" />

        <div className="responsive-grid-2">
          {/* About Card — curtain split from left */}
          <motion.div
            className="about-card"
            variants={aboutLeftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: "#00f3ff",
                  boxShadow: "0 0 12px #00f3ff",
                  animation: "pulse-glow 2s ease-in-out infinite",
                }}
              />
              <span style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.2em", color: "#00f3ff", textTransform: "uppercase" }}>
                Available for Roles & Opportunities
              </span>
            </div>

            <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.7, fontSize: "0.95rem", marginBottom: "20px" }}>
              {profile.summary}
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "12px", marginBottom: "20px" }}>
              {[
                { label: "Location", value: profile.location },
                { label: "Email", value: profile.email, cyan: true },
                { label: "Phone", value: profile.phone },
              ].map(({ label, value, cyan }) =>
                value ? (
                  <div key={label}>
                    <p style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "4px" }}>
                      {label}
                    </p>
                    <p style={{ fontSize: "0.85rem", fontWeight: 700, color: cyan ? "#00f3ff" : "white", wordBreak: "break-all" }}>
                      {value}
                    </p>
                  </div>
                ) : null
              )}
            </div>

            <motion.button
              onClick={() => {
                sounds.playClick();
                setIsResumeOpen(true);
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: "linear-gradient(135deg, rgba(0,243,255,0.15), rgba(0,102,204,0.3))",
                border: "1px solid rgba(0,243,255,0.4)",
                color: "#00f3ff",
                padding: "10px 20px",
                borderRadius: "8px",
                fontWeight: 700,
                fontSize: "0.82rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>📄 View ATS Resume / CV</span>
            </motion.button>
          </motion.div>

          {/* Education & Stats — curtain split from right */}
          <motion.div
            variants={aboutRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: "8px" }}>
              Education
            </h3>
            {education.map((edu, i) => (
              <motion.div
                key={i}
                className="edu-card"
                variants={eduCardVariants}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
              >
                <h4 style={{ color: "white", fontWeight: 800, fontSize: "0.95rem", marginBottom: "4px" }}>{edu.institution}</h4>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.82rem" }}>{edu.degree}</p>
                <div style={{ display: "flex", gap: "16px", marginTop: "10px" }}>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#00f3ff" }}>{edu.year}</span>
                  {edu.cgpa && <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#bc13fe" }}>CGPA: {edu.cgpa}</span>}
                </div>
              </motion.div>
            ))}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "8px" }}>
              {[
                { value: `${projects.length || 2}+`, label: "Core Projects" },
                { value: `${skills.length || 9}+`, label: "Tech Masteries" },
              ].map(({ value, label }, i) => (
                <motion.div
                  key={label}
                  className="stat-badge"
                  variants={statBadgeVariants}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  whileHover={{ scale: 1.08, y: -4 }}
                >
                  <span className="stat-value">{value}</span>
                  <span className="stat-label">{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== LEADERSHIP & IMPACT ===== */}
      <HighlightsSection />

      {/* ===== SKILLS (3D ORBIT + BADGES) ===== */}
      <section id="skills" className="portfolio-section">
        <SectionTitle number="03" title="Technical Skills" subtitle="Core Stack &amp; Proficiencies" />
        {!recruiterMode && <Skills3DOrbit />}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(clamp(130px, 22vw, 160px), 1fr))",
            gap: "16px",
          }}
        >
          {skills.map((skill, i) => (
            <SkillOrb key={i} skill={skill} index={i} />
          ))}
        </div>
      </section>

      {/* ===== FEATURED WORK ===== */}
      <section id="projects" className="portfolio-section">
        <SectionTitle number="04" title="Projects" subtitle="Engineered Systems &amp; Case Studies" />
        <div className="responsive-projects-grid">
          {projects.map((proj, i) => (
            <ProjectCard
              key={i}
              project={proj}
              index={i}
              recruiterMode={recruiterMode}
              onSelect={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      </section>

      {/* ===== CONTACT TRANSMISSION ===== */}
      <ContactSection profile={profile} />

      {/* ===== FOOTER ===== */}
      <footer style={{ position: "relative", zIndex: 1, padding: "36px clamp(16px, 4vw, 24px) calc(60px + var(--sab))", textAlign: "center" }}>
        <motion.div
          variants={footerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <div className="footer-line" style={{ marginBottom: "24px" }} />
          <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.45)", letterSpacing: "0.18em", textTransform: "uppercase" }}>
            © {new Date().getFullYear()} {profile.name} • Fullstack Web Developer • Python, React &amp; Django
          </p>
        </motion.div>
      </footer>

      {/* Interactive Developer CLI Terminal (Ctrl + K) */}
      <TerminalModal
        profile={profile}
        projects={projects}
        skills={skills}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Project Case Study & Architecture Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Printable ATS Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        profile={profile}
        skills={skills}
        projects={projects}
        education={education}
      />
    </div>
  );
}

export default App;
