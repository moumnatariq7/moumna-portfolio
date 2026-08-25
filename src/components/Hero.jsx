import React from "react";
import "./Hero.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <span className="hero-tag">
          👋 Welcome To My Portfolio
        </span>

        <h3>Hello, I'm</h3>

        <h1>
          Moumna <span>Tariq</span>
        </h1>

        <h2>
          Software Engineering Student
        </h2>

        <p>
          Passionate Software Engineering student at COMSATS University
          Abbottabad with strong interest in Frontend Development,
          Flutter, UI/UX Design and Modern Web Technologies.
          I love creating elegant, responsive and user-friendly
          digital experiences.
        </p>

        <div className="hero-buttons">

          <a href="#projects">
            View Projects
          </a>

          <a href="#contact" className="outline">
            Contact Me
          </a>

        </div>

        <div className="social-icons">

          <a
            href="https://github.com/moumnatariq7"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/moumna-tariq-094948389/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

      <div className="hero-right">

        <div className="circle">

          <img
            src="https://cdn-icons-png.flaticon.com/512/6997/6997662.png"
            alt="profile"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;