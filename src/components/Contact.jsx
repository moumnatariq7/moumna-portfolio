import React from "react";
import "./Contact.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-title">

        <h4>Let's Connect</h4>

        <h2>Contact Me</h2>

      </div>

      <div className="contact-container">

        <div className="contact-left">

          <h2>Get In Touch</h2>

          <p>
            I'm always interested in internship opportunities,
            freelance projects and collaborations.
            Feel free to contact me anytime.
          </p>

          <div className="contact-info">

            <div>

              <FaEnvelope className="contact-icon"/>

              <span>
                moumnatariq5@gmail.com
              </span>

            </div>

            <div>

              <FaPhoneAlt className="contact-icon"/>

              <span>
                03175779367
              </span>

            </div>

            <div>

              <FaMapMarkerAlt className="contact-icon"/>

              <span>
                COMSATS Road, Abbottabad
              </span>

            </div>

          </div>

          <div className="social-links">

            <a
              href="https://github.com/MoumnaTariq"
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

        <div className="contact-right">

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button>
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;