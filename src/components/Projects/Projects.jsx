import React from "react";
import "./Projects.scss";

import project1 from "../images/projects/projects-1.png";
import project2 from "../images/projects/projects-2.png";
import project3 from "../images/projects/projects-3.png";

const projects = [
  {
    title: "Todo App",
    description: "A simple and minimalist Todo App featuring a theme toggle button, the ability to add tasks, mark them as complete, and delete them when done",
    image: project1,
    link: "https://todo-app-6fk.pages.dev/",
  },
  {
    title: "Modern Clock",
    description: "A Stylish and Modern digital clock that displays the current time with an elegant, minimalist interface and smooth animations",
    image: project3,
    link: "https://modern-clock.pages.dev/",
  },
  {
    title: "Quiz App",
    description: "A fun and engaging Quiz App where users can test their knowledge, track scores, and enjoy a smooth, user-friendly interface.",
    image: project2,
    link: "https://quiz-app-8og.pages.dev/",
  },
];

const Projects = () => {
  return (
    <section className="projects">
      <div className="projects-container">
        <h2 className="projects-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <img src={project.image} alt={project.title} className="project-img" />
              <div className="project-info">
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                    View Project
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
