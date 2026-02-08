import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Contacts from "./components/Contact/Contact";
import Projects from "./components/Projects/Projects";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="contact">
          <Contacts />
        </section>
      </main>
      <footer className="footer">
        <div className="container">
          <p>
            &copy; 2025 My Portfolio. All rights reserved. Made with ❤️ and
            React
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
