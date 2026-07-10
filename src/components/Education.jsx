import React from "react";
import "./Education.css";
import { FaGraduationCap } from "react-icons/fa";

function Education() {
  return (
    <section className="education" id="education">

      <div className="education-title">

        <h4>Academic Background</h4>

        <h2>Education</h2>

      </div>

      <div className="education-container">

        <div className="education-card">

          <div className="edu-icon">
            <FaGraduationCap />
          </div>

          <div className="edu-content">

            <span>2024 - 2028</span>

            <h2>BS Software Engineering</h2>

            <h3>
              COMSATS University Islamabad,
              Abbottabad Campus
            </h3>

            <p>

              Currently pursuing a Bachelor's degree in
              Software Engineering with a strong focus on
              Software Development, Frontend Development,
              Mobile Application Development, Database
              Systems, UI/UX Design and Problem Solving.

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;