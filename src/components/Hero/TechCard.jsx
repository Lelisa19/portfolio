import React from "react";

const TechCard = ({ label, icon, positionClass, accentColor }) => {
  return (
    <div
      className={`tech-float-card ${positionClass}`}
      style={{ "--card-accent": accentColor }}
    >
      <span className="tech-float-icon">{icon}</span>
      <span className="tech-float-label">{label}</span>
    </div>
  );
};

export default TechCard;
