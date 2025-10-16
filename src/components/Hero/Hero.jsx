import React from "react";
import { Link } from "react-router-dom";
import Avatar from "../images/avater.svg";
import "./Hero.scss";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-text">
          <h1>
            Hi, I'm <span>Harshil</span>
          </h1>
          <h2>Frontend Developer</h2>
          <p>
            I am passionate about my craft and create modern, responsive
            websites that are not only visually appealing but also intuitive and
            user-friendly. I focus on every detail—from design aesthetics to
            smooth interactions—ensuring that each project delivers a seamless
            and engaging experience. I enjoy turning ideas into digital
            experiences that are functional, beautiful, and memorable.
          </p>
          <Link to="/contact" className="btn">
            Hire Me
          </Link>
          <Link to="/projects" className="btn">
            See Projects
          </Link>
        </div>
        <div className="hero-image">
          <img src={Avatar} alt="Harshil" />
        </div>
      </div>

      <div className="floating-circle"></div>
      <div className="floating-square"></div>
    </section>
  );
};

export default Hero;
