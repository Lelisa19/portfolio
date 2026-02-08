import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title fade-in-up">About Me</h2>

        <div className="about-content">
          <div className="about-text">
            <h3 className="about-subtitle">
              Building Modern, Reliable, and User-Focused Web Experiences
            </h3>

            <p className="about-description">
              I’m a web developer who is actively learning and building modern,
              responsive, and user-friendly websites. I enjoy breaking down
              complex ideas into simple, clean, and maintainable solutions.
            </p>

            <p className="about-description">
              My current focus is on HTML, CSS, JavaScript, and React. I follow
              best practices such as component-based architecture, reusable
              code, and responsive design to create scalable and professional
              web applications.
            </p>

            <p className="about-description">
              I continuously improve my skills by building real projects,
              learning from documentation, and studying how experienced
              developers structure and optimize their applications.
            </p>

            <div className="about-stats">
              <div className="stat">
                <h4>5+</h4>
                <p>Projects Built & Improved</p>
              </div>

              <div className="stat">
                <h4>1+</h4>
                <p>Year of Hands-On Learning</p>
              </div>

              <div className="stat">
                <h4>100%</h4>
                <p>Commitment to Growth</p>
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
