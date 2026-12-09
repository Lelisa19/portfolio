import React, { useEffect, useState } from "react";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  TelegramIcon,
} from "./HeroIcons";
import "./Hero.css";

const NAME_TEXT = "I'm Lelisa";
const ROLE_TEXT = "Full-Stack Developer";

const Hero = () => {
  const [prefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [nameIndex, setNameIndex] = useState(() =>
    prefersReducedMotion ? NAME_TEXT.length : 0
  );
  const [roleIndex, setRoleIndex] = useState(() =>
    prefersReducedMotion ? ROLE_TEXT.length : 0
  );
  const [typingPhase, setTypingPhase] = useState(() =>
    prefersReducedMotion ? "hold" : "typing-name"
  );

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    let delay = 75;
    if (typingPhase === "typing-name") {
      delay = nameIndex === 0 ? 240 : 85;
    } else if (typingPhase === "pause-between") {
      delay = 300;
    } else if (typingPhase === "typing-role") {
      delay = 65;
    } else if (typingPhase === "hold") {
      delay = 1800;
    } else if (typingPhase === "deleting-role") {
      delay = 35;
    } else if (typingPhase === "deleting-name") {
      delay = 45;
    }

    const timer = setTimeout(() => {
      if (typingPhase === "typing-name") {
        if (nameIndex < NAME_TEXT.length) {
          setNameIndex((prev) => prev + 1);
        } else {
          setTypingPhase("pause-between");
        }
      } else if (typingPhase === "pause-between") {
        setTypingPhase("typing-role");
      } else if (typingPhase === "typing-role") {
        if (roleIndex < ROLE_TEXT.length) {
          setRoleIndex((prev) => prev + 1);
        } else {
          setTypingPhase("hold");
        }
      } else if (typingPhase === "hold") {
        setTypingPhase("deleting-role");
      } else if (typingPhase === "deleting-role") {
        if (roleIndex > 0) {
          setRoleIndex((prev) => prev - 1);
        } else {
          setTypingPhase("deleting-name");
        }
      } else if (typingPhase === "deleting-name") {
        if (nameIndex > 0) {
          setNameIndex((prev) => prev - 1);
        } else {
          setTypingPhase("typing-name");
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [prefersReducedMotion, typingPhase, nameIndex, roleIndex]);

  const typedName = NAME_TEXT.slice(0, nameIndex);
  const typedRole = ROLE_TEXT.slice(0, roleIndex);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = sectionId === "home" ? 0 : element.offsetTop - 104;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="hero">
      {/* Ambient background effects */}
      <div className="hero-bg-effects" aria-hidden="true">
        <div className="hero-orb hero-orb-left"></div>
        <div className="hero-orb hero-orb-right"></div>
        <div className="hero-orb hero-orb-cyan"></div>
        <div className="hero-streak hero-streak-1"></div>
        <div className="hero-streak hero-streak-2"></div>
        <div className="hero-streak hero-streak-3"></div>
        <span className="hero-dot hero-dot-1"></span>
        <span className="hero-dot hero-dot-2"></span>
        <span className="hero-dot hero-dot-3"></span>
        <span className="hero-dot hero-dot-4"></span>
        <span className="hero-dot hero-dot-5"></span>
        <span className="hero-dot hero-dot-6"></span>
      </div>

      <div className="hero-shell">
        <div className="hero-container">
          {/* Left Column: Introduction */}
          <div className="hero-content">
            <p className="hero-greeting hero-stagger-1">
              <span>Hello</span>{" "}
              <span className="hero-wave" aria-hidden="true">
                👋
              </span>
            </p>

            <h1 className="hero-name hero-stagger-2" aria-label={NAME_TEXT}>
              <span>{typedName}</span>
              {(typingPhase === "typing-name" ||
                typingPhase === "pause-between" ||
                typingPhase === "deleting-name") && (
                  <span
                    className="typing-cursor typing-cursor-name"
                    aria-hidden="true"
                  />
                )}
            </h1>

            <h2 className="hero-role hero-stagger-3" aria-label={ROLE_TEXT}>
              <span className="hero-role-text">{typedRole}</span>
              {(typingPhase === "typing-role" ||
                typingPhase === "hold" ||
                typingPhase === "deleting-role") && (
                  <span
                    className={`typing-cursor typing-cursor-role ${typingPhase === "hold" ? "is-idle" : ""
                      }`}
                    aria-hidden="true"
                  />
                )}
            </h2>

            <p className="hero-description hero-stagger-4">
              I build modern, responsive, and scalable web applications. Turning
              ideas into powerful digital solutions.
            </p>

            <div className="hero-buttons hero-stagger-5">
              <button
                type="button"
                className="hero-btn hero-btn-primary"
                onClick={() => scrollToSection("projects")}
              >
                <span>Explore My Projects</span>
                <span className="hero-btn-arrow">
                  <ArrowUpRightIcon />
                </span>
              </button>

              <button
                type="button"
                className="hero-btn hero-btn-secondary"
                onClick={() => scrollToSection("contact")}
              >
                <span>Contact Me</span>
              </button>
            </div>

            <div className="hero-socials hero-stagger-6" aria-label="Social Links">
              <a
                href="https://github.com/Lelisa19"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon />
              </a>

              <a
                href="https://www.linkedin.com/in/lelisa-temesgen-2498a53b5/"
                className="hero-social-btn"
                aria-label="LinkedIn via Contact"
                title="Connect via Contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
              >
                <LinkedInIcon />
              </a>

              <a
                href="https://t.me/@Laloo19"
                className="hero-social-btn"
                aria-label="Telegram via Contact"
                title="Message via Contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
              >
                <TelegramIcon />
              </a>

              <a
                href="lalootam@gmail.com"
                className="hero-social-btn"
                aria-label="Email"
                title="Email lalootam@gmail.com"
              >
                <MailIcon />
              </a>
            </div>
          </div>

          {/* Right Column: Personal Portrait + Rings + Floating Tech Cards */}
          <div className="hero-visual">
            <div className="hero-portrait-stage">
              <div className="portrait-ambient-glow" aria-hidden="true"></div>
              <div className="portrait-ring-orbit" aria-hidden="true">
                <span className="orbit-particle orbit-particle-1"></span>
                <span className="orbit-particle orbit-particle-2"></span>
              </div>
              <div className="portrait-ring-pulse" aria-hidden="true"></div>
              <div className="portrait-ring-inner" aria-hidden="true"></div>

              <div className="hero-portrait-frame">
                <img
                  src="/laloo.png"
                  alt="Lelisa - Full-Stack Developer"
                  className="hero-portrait-img"
                />
              </div>

              {/* Decorative floating particles around portrait */}
              <span className="visual-spark visual-spark-1" aria-hidden="true"></span>
              <span className="visual-spark visual-spark-2" aria-hidden="true"></span>
              <span className="visual-spark visual-spark-3" aria-hidden="true"></span>
              <span className="visual-spark visual-spark-4" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
