import React, { useState } from "react";
import type { Project } from "../../data/projects";
import {
  CodePreviewIcon,
  ExternalLinkIcon,
  ProjectGitHubIcon,
} from "./ProjectsIcons";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const {
    title,
    description,
    category,
    screenshot,
    technologies,
    githubUrl,
    liveUrl,
    status,
    isPublic = true,
  } = project;

  const [imgFailed, setImgFailed] = useState(false);
  const showScreenshot = Boolean(screenshot && !imgFailed);
  const statusSlug = status.toLowerCase().replace(/\s+/g, "-");

  return (
    <article
      className="projects-card"
      style={{ "--card-index": index } as React.CSSProperties}
    >
      {/* Top Preview / Screenshot Area */}
      <div className="projects-card-media">
        {showScreenshot ? (
          <img
            src={screenshot}
            alt={`${title} screenshot`}
            className="projects-card-screenshot"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="projects-card-placeholder" aria-hidden="true">
            <div className="projects-mockup-bar">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="projects-mockup-body">
              <span className="projects-mockup-icon">
                <CodePreviewIcon />
              </span>
              <span className="projects-mockup-title">{title}</span>
            </div>
          </div>
        )}

        <div className="projects-card-badges">
          <span className="projects-category-chip">{category}</span>
          <span className={`projects-status-pill projects-status-${statusSlug}`}>
            {status}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="projects-card-body">
        <h3 className="projects-card-title">{title}</h3>
        <p className="projects-card-desc">{description}</p>

        <div className="projects-card-tech" aria-label="Technologies used">
          {technologies.map((tech) => (
            <span key={tech} className="projects-tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="projects-card-actions">
          {isPublic && githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="projects-btn projects-btn-github"
            >
              <span className="projects-btn-icon" aria-hidden="true">
                <ProjectGitHubIcon />
              </span>
              <span>GitHub</span>
            </a>
          ) : (
            <a href="#contact" className="projects-btn projects-btn-request">
              <span>Request Code</span>
            </a>
          )}

          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="projects-btn projects-btn-live"
            >
              <span>Live Demo</span>
              <span className="projects-btn-icon" aria-hidden="true">
                <ExternalLinkIcon />
              </span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
