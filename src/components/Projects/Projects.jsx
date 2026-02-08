import React from "react";
import ProjectCard from "./ProjectCard";
import "./Projects.css";

const Projects = () => {
  const projects = [
    {
      title: "WorkConnect Platform",
      description:
        "A universal job and skill platform connecting skilled and non-skilled workers with employers.",
      technologies: ["React", "Node.js", "MYSQL", "Express"],
      github: "",
      live: "",
      status: "In Progress",
       isPublic: false,
    },
    {
      title: "Portfolio Website",
      description:
        "Personal portfolio website showcasing skills, projects, and contact information.",
      technologies: ["React", "CSS", "Framer Motion"],
      github: "",
      live: "",
      status: "Planned",
       isPublic: false,
    },
  ];

  return (
    <section className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          Some things I’m building and planning
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
