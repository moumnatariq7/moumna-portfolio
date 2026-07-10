import React from "react";
import "./Experience.css";
import { FaBriefcase } from "react-icons/fa";

function Experience() {
  return (
    <section className="experience" id="experience">

      <div className="experience-heading">
        <h4>My Journey</h4>
        <h2>Experience</h2>
      </div>

      <div className="timeline">

        <div className="timeline-item left">
          <div className="timeline-content">
            <FaBriefcase className="exp-icon" />
            <h3>Frontend Developer</h3>
            <h4>Developers Hub Corporation</h4>
            <span>Internship</span>

            <p>
              Developed responsive web interfaces using React, HTML, CSS and
              JavaScript while collaborating with the development team.
            </p>
          </div>
        </div>

        <div className="timeline-item right">
          <div className="timeline-content">
            <FaBriefcase className="exp-icon" />
            <h3>UI/UX Designer</h3>
            <h4>Elite Tech Solutions</h4>
            <span>Internship</span>

            <p>
              Designed modern user interfaces, wireframes and interactive
              prototypes with a focus on user experience.
            </p>
          </div>
        </div>

        <div className="timeline-item left">
          <div className="timeline-content">
            <FaBriefcase className="exp-icon" />
            <h3>UI/UX Designer</h3>
            <h4>Syntex Hub</h4>
            <span>Internship</span>

            <p>
              Worked on design systems, mobile app interfaces and responsive
              layouts using Figma.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Experience;