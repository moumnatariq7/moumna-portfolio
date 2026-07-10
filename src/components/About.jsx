import React from "react";
import "./About.css";
import { FaCode, FaMobileAlt, FaPaintBrush, FaDatabase } from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-heading">
        <h4>Get To Know Me</h4>
        <h2>About Me</h2>
      </div>

      <div className="about-content">

        <p>
          Hello! I'm <span className="highlight">Moumna Tariq</span>, a Software
          Engineering student at COMSATS University Islamabad, Abbottabad Campus.
          I enjoy designing and developing modern, responsive and user-friendly
          web and mobile applications.
        </p>

        <p>
          My interests include React Development, Flutter App Development,
          Firebase, UI/UX Design and solving real-world problems through
          technology. I love learning new technologies and continuously improving
          my skills by working on practical projects.
        </p>

        <div className="about-cards">

          <div className="about-card">
            <FaCode />
            <h3>Frontend</h3>
            <p>React JS • HTML • CSS • JavaScript</p>
          </div>

          <div className="about-card">
            <FaMobileAlt />
            <h3>Mobile Apps</h3>
            <p>Flutter • Firebase</p>
          </div>

          <div className="about-card">
            <FaPaintBrush />
            <h3>UI/UX Design</h3>
            <p>Figma • Wireframes • Prototypes</p>
          </div>

          <div className="about-card">
            <FaDatabase />
            <h3>Database</h3>
            <p>Firebase • MySQL</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;