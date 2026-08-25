import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menu, setMenu] = useState(false);

  return (
    <nav className="navbar">

      <div className="logo">
        <span>M</span>oumna.
      </div>

      <ul className={menu ? "nav-links active" : "nav-links"}>

        <li>
          <a href="#home" onClick={() => setMenu(false)}>
            Home
          </a>
        </li>

        <li>
          <a href="#about" onClick={() => setMenu(false)}>
            About
          </a>
        </li>

        <li>
          <a href="#skills" onClick={() => setMenu(false)}>
            Skills
          </a>
        </li>

        <li>
          <a href="#experience" onClick={() => setMenu(false)}>
            Experience
          </a>
        </li>

        <li>
          <a href="#education" onClick={() => setMenu(false)}>
            Education
          </a>
        </li>

        <li>
          <a href="#projects" onClick={() => setMenu(false)}>
            Projects
          </a>
        </li>

        <li>
          <a href="#contact" onClick={() => setMenu(false)}>
            Contact
          </a>
        </li>

      </ul>

      <a
        href="https://github.com/moumnatariq7"
        target="_blank"
        rel="noreferrer"
        className="github-btn"
      >
        GitHub
      </a>

      <div
        className={menu ? "hamburger active" : "hamburger"}
        onClick={() => setMenu(!menu)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

    </nav>
  );
}

export default Navbar;