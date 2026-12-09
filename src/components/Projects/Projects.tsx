import React, { useEffect, useMemo, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";
import { ChevronDownIcon, FolderSparkIcon } from "./ProjectsIcons";
import "./Projects.css";

const PROJECTS_PER_PAGE = 6;

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState<number>(PROJECTS_PER_PAGE);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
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
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [isVisible]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category)))],
    []
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const visibleProjects = useMemo(
    () => filteredProjects.slice(0, visibleCount),
    [filteredProjects, visibleCount]
  );

  const hasMore = visibleCount < filteredProjects.length;
  const canShowLess =
    filteredProjects.length > PROJECTS_PER_PAGE && visibleCount > PROJECTS_PER_PAGE;

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setVisibleCount(PROJECTS_PER_PAGE);
  };

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + PROJECTS_PER_PAGE);
  };

  const handleShowLess = () => {
    setVisibleCount(PROJECTS_PER_PAGE);
  };

  return (
    <div
      ref={sectionRef}
      className={`projects-section ${isVisible ? "is-visible" : ""}`}
    >
      {/* Background Deep Plum, Magenta & Warm Orange Effects */}
      <div className="projects-bg-effects" aria-hidden="true">
        <div className="projects-orb projects-orb-magenta"></div>
        <div className="projects-orb projects-orb-orange"></div>
        <div className="projects-streak projects-streak-1"></div>
        <div className="projects-streak projects-streak-2"></div>
        <div className="projects-dot-grid projects-dot-grid-1"></div>
        <div className="projects-dot-grid projects-dot-grid-2"></div>
        <span className="projects-neon-dot projects-neon-dot-1"></span>
        <span className="projects-neon-dot projects-neon-dot-2"></span>
        <span className="projects-neon-dot projects-neon-dot-3"></span>
      </div>

      <div className="projects-shell">
        <header className="projects-header">
          <div className="projects-badge">
            <span className="projects-badge-icon" aria-hidden="true">
              <FolderSparkIcon />
            </span>
            <span>Portfolio Showcase</span>
          </div>

          <h2 className="projects-heading">
            <span className="projects-heading-white">Featured </span>
            <span className="projects-heading-gradient">Projects</span>
          </h2>

          <p className="projects-subtitle">
            Real-world web applications I&apos;ve built and am actively developing
          </p>
        </header>

        {/* Dynamic Category Filter Bar */}
        <div
          className="projects-filters"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`projects-filter-btn ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => handleCategoryChange(category)}
              >
                <span>{category}</span>
                <span className="projects-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive 3 / 2 / 1 Column Grid */}
        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Pagination / Show More Controls */}
        {(hasMore || canShowLess) && (
          <div className="projects-pagination">
            {hasMore && (
              <button
                type="button"
                className="projects-more-btn"
                onClick={handleShowMore}
              >
                <span>
                  Show More ({filteredProjects.length - visibleCount} remaining)
                </span>
                <span className="projects-more-icon" aria-hidden="true">
                  <ChevronDownIcon />
                </span>
              </button>
            )}

            {canShowLess && (
              <button
                type="button"
                className="projects-less-btn"
                onClick={handleShowLess}
              >
                <span>Show Less</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
