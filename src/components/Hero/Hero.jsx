import React, { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const toRotate = ['Web Developer', 'UI/UX Designer', 'Problem Solver', 'Creative Thinker'];

  useEffect(() => {
    const currentText = toRotate[currentIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        if (text.length < currentText.length) {
          setText(currentText.substring(0, text.length + 1));
        } else {
          // Finished typing, wait then start deleting
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        // Deleting backward
        if (text.length > 0) {
          setText(currentText.substring(0, text.length - 1));
        } else {
          // Finished deleting, move to next text
          setIsDeleting(false);
          setCurrentIndex((currentIndex + 1) % toRotate.length);
        }
      }
    }, isDeleting ? 50 : 100); // Faster deletion

    return () => clearTimeout(timeout);
  }, [text, isDeleting, currentIndex, toRotate]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h4 className="hero-greeting fade-in-up">Hello, I'm</h4>
          <h1 className="hero-name fade-in-up">Lelisa Temesgen</h1>
          <h2 className="hero-title fade-in-up">
            I'm a <span className="txt-rotate">{text}</span>
          </h2>
          <p className="hero-description fade-in-up">
            I create beautiful, functional websites and applications with modern technologies 
            and stunning animations. Let's build something amazing together!
          </p>
          <div className="hero-buttons fade-in-up">
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </button>
          </div>
        </div>
        
        <div className="hero-image-container">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
          <div className="hero-image float">
            <img src="/laloo.jpg" alt="Lelisa Temesgen" className="profile-photo" />
          </div>
        </div>
      </div>
      
      <div 
        className="scroll-indicator"
        onClick={() => scrollToSection('about')}
      >
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <div className="arrow"></div>
      </div>
    </section>
  );
};

export default Hero;