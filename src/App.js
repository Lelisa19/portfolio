import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Contacts from "./components/Contact/Contact";
import "./App.css";
import Form from "./practice/Form";
import UseStatecounter from "./HOOKS/useState";
import UseStateobject from "./HOOKS/UseStateobject";
function App() {
  return (
    <div className="App">
      {/* <UseStateobject></UseStateobject> */}
      {/* <UseStatecounter></UseStatecounter> */}
      {/* <Form></Form> */}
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
