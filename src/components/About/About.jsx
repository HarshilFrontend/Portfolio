import React from "react";
import "./About.scss";
import SkillCard from "./Card/SkillCard";

// Import images
import html from "../images/skills/html.png";
import css from "../images/skills/css.png";
import scss from "../images/skills/sass.png";
import bootstrap from "../images/skills/bootstrap.png";
import js from "../images/skills/js.png";
import jquery from "../images/skills/jquery.svg";
import reactImg from "../images/skills/react.png";
import vue from "../images/skills/vue.png";
import figma from "../images/skills/figma.png";
import photoshop from "../images/skills/photoshop.png";
import git from "../images/skills/git.png";
import github from "../images/skills/github.png";

const skills = [
  { name: "HTML", level: "Advanced", img: html },
  { name: "CSS", level: "Advanced", img: css },
  { name: "SCSS", level: "Advanced", img: scss },
  { name: "Bootstrap", level: "Advanced", img: bootstrap },
  { name: "JavaScript", level: "Intermediate", img: js },
  { name: "jQuery", level: "Intermediate", img: jquery },
  { name: "React.js", level: "Intermediate", img: reactImg },
  { name: "Vue.js", level: "Basic", img: vue },
  { name: "Figma", level: "Intermediate", img: figma },
  { name: "Photoshop", level: "Intermediate", img: photoshop },
  { name: "Git", level: "Intermediate", img: git },
  { name: "Git Hub", level: "Intermediate", img: github },
];

const About = () => {
  return (
    <section className="about">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>
        <p className="about-text">
          I love transforming ideas into interactive and engaging web
          experiences. With a strong foundation in modern web technologies, I
          focus on writing clean, maintainable code while creating interfaces
          that are both visually appealing and user-friendly. I’m always
          learning, experimenting, and pushing the boundaries to deliver
          seamless digital experiences.
        </p>

        <h3 className="skills-title">My Skills</h3>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <SkillCard
              key={index}
              name={skill.name}
              level={skill.level}
              img={skill.img}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
