import React from 'react';
import './About.css';
import profileImg from '../assets/profile.jpg.jpeg';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-image">
          <img src={profileImg} alt="Profile" />
        </div>
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            I’m a passionate MERN Stack Developer with experience in building dynamic,
            responsive, and scalable web applications. My goal is to create impactful
            solutions using clean code and modern design.
          </p>
          <p>
            When I’m not coding, I enjoy exploring new technologies, contributing to
            open-source, and sharing my knowledge with others.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
