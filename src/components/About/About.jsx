import React, { useEffect, useRef, useState } from "react";
import {
  AboutMongoIcon,
  AboutNodeIcon,
  AboutReactIcon,
  AboutTypeScriptIcon,
  CodeSymbolIcon,
  GraduationCapIcon,
  LightbulbIcon,
  OpenBookIcon,
  PersonIcon,
  RocketIcon,
} from "./AboutIcons";
import "./About.css";

const identityCards = [
  {
    title: "Software Engineering Student",
    icon: <GraduationCapIcon />,
    variant: "electric",
  },
  {
    title: "Full-Stack Developer",
    icon: <CodeSymbolIcon />,
    variant: "cyan",
  },
];

const featureCards = [
  {
    title: "Problem Solving",
    icon: <LightbulbIcon />,
  },
  {
    title: "Continuous Learning",
    icon: <OpenBookIcon />,
  },
  {
    title: "Building for Impact",
    icon: <RocketIcon />,
  },
];

const techBadges = [
  {
    name: "React",
    icon: <AboutReactIcon />,
  },
  {
    name: "TypeScript",
    icon: <AboutTypeScriptIcon />,
  },
  {
    name: "Node.js",
    icon: <AboutNodeIcon />,
  },
  {
    name: "MongoDB",
    icon: <AboutMongoIcon />,
  },
];

const AboutIdentityCard = ({ title, icon, variant, index }) => (
  <article
    className={`about-identity-card about-identity-${variant}`}
    style={{ "--stagger-index": index }}
  >
    <div className="about-identity-icon" aria-hidden="true">
      {icon}
    </div>
    <h4 className="about-identity-title">{title}</h4>
  </article>
);

const AboutFeatureCard = ({ title, icon, index }) => (
  <article
    className="about-feature-card"
    style={{ "--stagger-index": index }}
  >
    <span className="about-feature-icon" aria-hidden="true">
      {icon}
    </span>
    <span className="about-feature-title">{title}</span>
  </article>
);

const AboutTechBadge = ({ name, icon, index }) => (
  <div
    className="about-tech-badge"
    style={{ "--stagger-index": index }}
  >
    <span className="about-tech-icon" aria-hidden="true">
      {icon}
    </span>
    <span className="about-tech-name">{name}</span>
  </div>
);

const About = () => {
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
      className={`about-section ${isVisible ? "is-visible" : ""}`}
    >
      {/* Background Blue/Cyan Ambient Lighting, Waves, Streaks & Dots */}
      <div className="about-bg-effects" aria-hidden="true">
        <div className="about-top-transition"></div>
        <div className="about-orb about-orb-cyan-tl"></div>
        <div className="about-orb about-orb-blue-br"></div>
        <div className="about-orb about-orb-cyan-tr"></div>

        {/* Abstract flowing blue/cyan wave shapes */}
        <svg
          className="about-wave about-wave-top"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            d="M0,128L80,144C160,160,320,192,480,181.3C640,171,800,117,960,112C1120,107,1280,149,1360,170.7L1440,192L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"
            fill="url(#aboutWaveTopGrad)"
          />
          <defs>
            <linearGradient id="aboutWaveTopGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.52" />
              <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#087BFF" stopOpacity="0.14" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          className="about-wave about-wave-bottom"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            d="M0,224L90,208C180,192,360,160,540,170.7C720,181,900,235,1080,240C1260,245,1350,203,1395,181.3L1440,160L1440,320L1395,320C1350,320,1260,320,1080,320C900,320,720,320,540,320C360,320,180,320,90,320L0,320Z"
            fill="url(#aboutWaveBottomGrad)"
          />
          <defs>
            <linearGradient id="aboutWaveBottomGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.52" />
            </linearGradient>
          </defs>
        </svg>

        <div className="about-streak about-streak-1"></div>
        <div className="about-streak about-streak-2"></div>
        <div className="about-streak about-streak-3"></div>
        <div className="about-dot-grid about-dot-grid-1"></div>
        <div className="about-dot-grid about-dot-grid-2"></div>
        <span className="about-neon-dot about-neon-dot-1"></span>
        <span className="about-neon-dot about-neon-dot-2"></span>
        <span className="about-neon-dot about-neon-dot-3"></span>
        <span className="about-neon-dot about-neon-dot-4"></span>
      </div>

      <div className="about-shell">
        <div className="about-grid">
          {/* Left Column: Personal Photograph */}
          <div className="about-portrait-col">
            <div className="about-portrait-stage">
              <div className="about-portrait-electric-glow" aria-hidden="true"></div>
              <div className="about-portrait-cyan-glow" aria-hidden="true"></div>
              <div className="about-portrait-orbit" aria-hidden="true">
                <span className="about-orbit-node about-orbit-node-1"></span>
                <span className="about-orbit-node about-orbit-node-2"></span>
              </div>
              <div className="about-portrait-dots" aria-hidden="true"></div>
              <div className="about-portrait-line about-line-blue" aria-hidden="true"></div>
              <div className="about-portrait-line about-line-cyan" aria-hidden="true"></div>

              <span className="about-particle about-particle-1" aria-hidden="true"></span>
              <span className="about-particle about-particle-2" aria-hidden="true"></span>
              <span className="about-particle about-particle-3" aria-hidden="true"></span>
              <span className="about-particle about-particle-4" aria-hidden="true"></span>

              <div className="about-portrait-border">
                <div className="about-portrait-frame">
                  <img
                    src="/laloo.png"
                    alt="Lelisa - Full-Stack Developer"
                    className="about-portrait-img"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: About Me Content */}
          <div className="about-content-col">
            <div className="about-badge">
              <span className="about-badge-icon" aria-hidden="true">
                <PersonIcon />
              </span>
              <span>WHO I AM</span>
            </div>

            <h2 className="about-heading">
              <span className="about-heading-light">About </span>
              <span className="about-heading-gradient">Me</span>
            </h2>

            <h3 className="about-lead">
              Turning ideas into meaningful digital experiences
            </h3>

            <div className="about-copy">
              <p>
                I&apos;m a junior full-stack developer, passionate about building
                modern, responsive, and scalable web applications. I love
                learning new technologies, writing clean code, and solving
                real-world problems.
              </p>
              <p>
                Through continuous learning and hands-on projects, I strive to
                grow as a developer and contribute to innovative solutions.
              </p>
            </div>

            {/* Professional Identity Cards */}
            <div className="about-identity-grid">
              {identityCards.map((card, index) => (
                <AboutIdentityCard
                  key={card.title}
                  title={card.title}
                  icon={card.icon}
                  variant={card.variant}
                  index={index}
                />
              ))}
            </div>

            {/* Developer Strength Cards */}
            <div className="about-features-row">
              {featureCards.map((card, index) => (
                <AboutFeatureCard
                  key={card.title}
                  title={card.title}
                  icon={card.icon}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Technology Stack Badges */}
        <div className="about-tech-row" aria-label="Core Technology Stack">
          {techBadges.map((tech, index) => (
            <AboutTechBadge
              key={tech.name}
              name={tech.name}
              icon={tech.icon}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
