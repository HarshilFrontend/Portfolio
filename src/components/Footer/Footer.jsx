import React, { useState } from "react";
import "./Footer.scss";

const Footer = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="footer-main">
      <footer className="glass-footer">
        <p className="footer-text">© Harshil | Frontend Developer</p>

        <div className={`footer-links ${isOpen ? "open" : ""}`}>
          <a
            href="https://www.linkedin.com/in/harshil-developer/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/HarshilFrontend"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            GitHub
          </a>
          <a
            href="https://www.youtube.com/@HarshilCodingStudio"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            YouTube
          </a>
          <a href="mailto:harshil.frontend@gmail.com" onClick={closeMenu}>
            Gmail
          </a>
        </div>

        {/* Hamburger Icon */}
        <div
          className={`menu-toggle ${isOpen ? "open" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
