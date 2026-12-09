import React, { useEffect, useRef, useState } from "react";
import {
  BadgeRocketIcon,
  ChartBarIcon,
  FolderIcon,
  PanelCodeIcon,
  SkillExpressIcon,
  SkillJavaScriptIcon,
  SkillMongoIcon,
  SkillMySqlIcon,
  SkillNextJsIcon,
  SkillNodeIcon,
  SkillPythonIcon,
  SkillReactIcon,
  SkillTypeScriptIcon,
  TrophyIcon,
} from "./SkillsIcons";
import "./Skills.css";

// Editable self-assessed skill levels grounded in existing portfolio projects & Skills.jsx
const skillProgressItems = [
  { name: "React", level: 88, icon: <SkillReactIcon /> },
  { name: "TypeScript", level: 80, icon: <SkillTypeScriptIcon /> },
  { name: "JavaScript", level: 90, icon: <SkillJavaScriptIcon /> },
  { name: "Node.js", level: 85, icon: <SkillNodeIcon /> },
  { name: "Express.js", level: 75, icon: <SkillExpressIcon /> },
  { name: "MongoDB", level: 75, icon: <SkillMongoIcon /> },
  { name: "MySQL", level: 70, icon: <SkillMySqlIcon /> },
  { name: "Python", level: 82, icon: <SkillPythonIcon /> },
];

const technologyCards = [
  { name: "React", icon: <SkillReactIcon /> },
  { name: "TypeScript", icon: <SkillTypeScriptIcon /> },
  { name: "Next.js", icon: <SkillNextJsIcon /> },
  { name: "Node.js", icon: <SkillNodeIcon /> },
  { name: "Express.js", icon: <SkillExpressIcon /> },
  { name: "MongoDB", icon: <SkillMongoIcon /> },
  { name: "MySQL", icon: <SkillMySqlIcon /> },
  { name: "Python", icon: <SkillPythonIcon /> },
];

// Grounded in verified About.jsx & Projects.jsx data
const skillsStats = [
  { value: "1+", label: "Year of Experience", icon: <TrophyIcon /> },
  { value: "5+", label: "Projects Completed", icon: <FolderIcon /> },
  { value: "JS / TS", label: "JavaScript & TypeScript", icon: <PanelCodeIcon /> },
  { value: "Always", label: "Learning & Building", icon: <BadgeRocketIcon /> },
];

const SkillProgressRow = ({ name, level, icon, index, isVisible }) => (
  <div
    className="skills-row"
    style={{ "--row-index": index }}
  >
    <div className="skills-row-label">
      <span className="skills-row-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="skills-row-name">{name}</span>
    </div>

    <div
      className="skills-bar-track"
      role="progressbar"
      aria-label={name}
      aria-valuenow={level}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="skills-bar-fill"
        style={{
          width: isVisible ? `${level}%` : "0%",
          transitionDelay: `${0.2 + index * 0.08}s`,
        }}
      />
    </div>

    <span className="skills-row-percent">{level}%</span>
  </div>
);

const TechGridCard = ({ name, icon, index }) => (
  <article
    className="skills-tech-card"
    style={{ "--card-index": index }}
  >
    <div className="skills-tech-icon" aria-hidden="true">
      {icon}
    </div>
    <span className="skills-tech-name">{name}</span>
  </article>
);

const SkillsStatItem = ({ value, label, icon }) => (
  <div className="skills-stat-item">
    <div className="skills-stat-icon" aria-hidden="true">
      {icon}
    </div>
    <div className="skills-stat-copy">
      <span className="skills-stat-value">{value}</span>
      <span className="skills-stat-label">{label}</span>
    </div>
  </div>
);

const Skills = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (isVisible) return undefined;

    const target = sectionRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div
      ref={sectionRef}
      className={`skills-section ${isVisible ? "is-visible" : ""}`}
    >
      {/* Background Navy, Electric Blue & Cyan Effects */}
      <div className="skills-bg-effects" aria-hidden="true">
        <div className="skills-orb skills-orb-blue"></div>
        <div className="skills-orb skills-orb-cyan"></div>

        <svg
          className="skills-wave skills-wave-top"
          viewBox="0 0 1440 280"
          preserveAspectRatio="none"
        >
          <path
            d="M0,120L96,138C192,156,384,192,576,176C768,160,960,92,1152,88C1344,84,1392,136,1440,162L1440,0L0,0Z"
            fill="url(#skillsWaveTopGrad)"
          />
          <defs>
            <linearGradient id="skillsWaveTopGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#082B50" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#087BFF" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#00D9E8" stopOpacity="0.12" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          className="skills-wave skills-wave-bottom"
          viewBox="0 0 1440 280"
          preserveAspectRatio="none"
        >
          <path
            d="M0,192L96,170C192,148,384,104,576,120C768,136,960,212,1152,224C1344,236,1392,184,1440,158L1440,280L0,280Z"
            fill="url(#skillsWaveBottomGrad)"
          />
          <defs>
            <linearGradient id="skillsWaveBottomGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00D9E8" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#087BFF" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#082B50" stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </svg>

        <div className="skills-line skills-line-1"></div>
        <div className="skills-line skills-line-2"></div>
        <div className="skills-dot-grid skills-dot-grid-1"></div>
        <div className="skills-dot-grid skills-dot-grid-2"></div>
        <span className="skills-neon-dot skills-neon-dot-1"></span>
        <span className="skills-neon-dot skills-neon-dot-2"></span>
        <span className="skills-neon-dot skills-neon-dot-3"></span>
        <span className="skills-neon-dot skills-neon-dot-4"></span>
      </div>

      <div className="skills-shell">
        {/* Top Center Header */}
        <header className="skills-header">
          <div className="skills-badge">
            <span className="skills-badge-icon" aria-hidden="true">
              <BadgeRocketIcon />
            </span>
            <span>My Skills</span>
          </div>

          <h2 className="skills-heading">
            <span className="skills-heading-white">Skills &amp; </span>
            <span className="skills-heading-gradient">Technologies</span>
          </h2>

          <p className="skills-subtitle">Tools and technologies I work with</p>
        </header>

        {/* Two Side-by-Side Glassmorphism Panels */}
        <div className="skills-panels-grid">
          {/* Left Panel: My Skills Progress Bars */}
          <section className="skills-panel skills-panel-left" aria-labelledby="skills-left-title">
            <div className="skills-panel-head">
              <div className="skills-panel-title-row">
                <span className="skills-panel-icon" aria-hidden="true">
                  <ChartBarIcon />
                </span>
                <h3 id="skills-left-title" className="skills-panel-title">
                  My Skills
                </h3>
              </div>
              <p className="skills-panel-desc">Continuously improving...</p>
            </div>

            <div className="skills-list">
              {skillProgressItems.map((skill, index) => (
                <SkillProgressRow
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  icon={skill.icon}
                  index={index}
                  isVisible={isVisible}
                />
              ))}
            </div>
          </section>

          {/* Right Panel: Technologies Grid */}
          <section className="skills-panel skills-panel-right" aria-labelledby="skills-right-title">
            <div className="skills-panel-head">
              <div className="skills-panel-title-row">
                <span className="skills-panel-icon" aria-hidden="true">
                  <PanelCodeIcon />
                </span>
                <h3 id="skills-right-title" className="skills-panel-title">
                  Technologies
                </h3>
              </div>
              <p className="skills-panel-desc">Building with modern tools</p>
            </div>

            <div className="skills-tech-grid">
              {technologyCards.map((tech, index) => (
                <TechGridCard
                  key={tech.name}
                  name={tech.name}
                  icon={tech.icon}
                  index={index}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Bottom Statistics Bar */}
        <div className="skills-stats-bar" aria-label="Skills Highlights">
          {skillsStats.map((stat) => (
            <SkillsStatItem
              key={stat.label}
              value={stat.value}
              label={stat.label}
              icon={stat.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
