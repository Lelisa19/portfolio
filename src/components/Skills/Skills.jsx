import React, { useState, useEffect } from 'react';
import './Skills.css';

const Skills = () => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const skills = [
    { name: 'HTML/CSS', level: 95, color: '#e34f26' },
    { name: 'JavaScript', level: 90, color: '#f7df1e' },
    { name: 'React', level: 88, color: '#61dafb' },
    { name: 'Node.js', level: 85, color: '#339933' },
    { name: 'Python', level: 82, color: '#3776ab' },
    { name: 'UI/UX Design', level: 78, color: '#ff6b6b' }
  ];

  const tools = [
    { name: 'VS Code', icon: '💻' },
    { name: 'Git', icon: '📚' },
    { name: 'Figma', icon: '🎨' },
    { name: 'Photoshop', icon: '🖼️' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'AWS', icon: '☁️' }
  ];

  return (
    <section className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        
        <div className="skills-content">
          <div className="skills-left">
            <h3 className="skills-subtitle">Technical Skills</h3>
            <div className="skills-list">
              {skills.map((skill, index) => (
                <div key={skill.name} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress"
                      style={{ 
                        width: animated ? `${skill.level}%` : '0%',
                        backgroundColor: skill.color
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-right">
            <h3 className="skills-subtitle">Tools & Technologies</h3>
            <div className="tools-grid">
              {tools.map((tool, index) => (
                <div 
                  key={tool.name} 
                  className="tool-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="tool-icon">{tool.icon}</div>
                  <span className="tool-name">{tool.name}</span>
                </div>
              ))}
            </div>

            <div className="skills-fun-fact">
              <h4>🚀 Fun Fact</h4>
              <p>I write clean, maintainable code and love learning new technologies every day!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;