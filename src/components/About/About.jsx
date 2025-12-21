import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title fade-in-up">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <h3 className="about-subtitle">Helping Businesses Stand Out Online</h3>
            <p className="about-description">
             I’m a passionate web developer with over 3 years of experience creating modern, 
             responsive, and user-friendly websites. I love turning complex problems into simple, 
             elegant designs that users enjoy.
              </p>
           <p className="about-description">
             I specialize in HTML, CSS, JavaScript, and 
             React to build websites that help businesses stand out online,
              engage users, and grow. I deliver fast, clean, and reliable web 
              solutions tailored to each client’s needs.
                  </p>

            <p className="about-description">
              When I'm not coding, you can find me exploring new technologies, 
              contributing to open-source projects, or enjoying the great outdoors.
            </p>
            
            <div className="about-stats">
              <div className="stat">
                <h4>50+</h4>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h4>3+</h4>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <h4>100%</h4>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="image-card">
              <div className="card-content">
                <div className="profile-image">
                  <img src="/lab.jpg" alt="About Me" />
                </div>
                <div className="card-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;