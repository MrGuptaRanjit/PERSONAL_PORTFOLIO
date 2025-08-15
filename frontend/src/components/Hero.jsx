import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <span className="pill">Full-Stack Developer • MERN</span>
          <h1>Hi, I'm Ranjit. I build fast, responsive web apps.</h1>
          <p className="lead">
            Clean UI, accessible UX, and production-ready code. Based in India,
            open to remote work.
          </p>
          <div className="cta">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn">Contact Me</a>
          </div>
          <div className="mini-stats">
            <div className="stat"><b>5+</b><span>Projects</span></div>
            <div className="stat"><b>3</b><span>MERN Apps</span></div>
            <div className="stat"><b>100%</b><span>Responsive</span></div>
          </div>
        </div>
        <div className="hero-card">
          <strong>What I do</strong>
          <p>
            Frontend (React), Backend (Node/Express), REST APIs, MongoDB, and a
            sprinkle of animations that feel good.
          </p>
          <p>
            Performance-first: semantic HTML, CSS Grid/Flexbox, and accessibility
            baked in.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
