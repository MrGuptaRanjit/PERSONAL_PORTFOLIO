import React from 'react';
import './Projects.css';

const projectsData = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio website built with React and CSS to showcase my skills and projects.",
    image: "https://via.placeholder.com/300x200",
    link: "#"
  },
  {
    title: "To-Do List App",
    description: "A responsive to-do list app with CRUD functionality using React and local storage.",
    image: "https://via.placeholder.com/300x200",
    link: "https://mrguptaranjit.github.io/MY_TO_DO_LIST/"
  },
  {
    title: "Weather App",
    description: "A weather forecast application using OpenWeather API with real-time updates.",
    image: "https://via.placeholder.com/300x200",
    link: "https://mrguptaranjit.github.io/WEATHER_APP/"
  }
];

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card">
            <img src={project.image} alt={project.title} />
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
