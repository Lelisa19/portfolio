import React from "react";

const ProjectCard = ({ project }) => {
  const { title, description, technologies, github, live, status } = project;

  return (
    <div className="project-card horizontal">
      {/* Left side */}
      <div className="project-image">
        <span>Preview</span>
      </div>

      {/* Right side */}
      <div className="project-content">
        <span className="project-status">{status}</span>

        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>

        <div className="project-tech">
          {technologies.map((tech, index) => (
            <span key={index} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-buttons">
  {project.isPublic ? (
    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-github">
      GitHub
    </a>
  ) : (
    <a href="#contact" className="btn btn-request">
      Request Code
    </a>
  )}
  
  {project.live && (
    <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-live">
      Live Demo
    </a>
  )}
</div>

      </div>
    </div>
  );
};

export default ProjectCard;
