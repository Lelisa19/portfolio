import React from "react";

const StatItem = ({ icon, value, label }) => {
  return (
    <div className="hero-stat-item">
      <div className="hero-stat-icon" aria-hidden="true">
        {icon}
      </div>
      <div className="hero-stat-copy">
        <span className="hero-stat-value">{value}</span>
        <span className="hero-stat-label">{label}</span>
      </div>
    </div>
  );
};

export default StatItem;
