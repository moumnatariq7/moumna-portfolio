import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

// EmailJS Public Key
emailjs.init("U-hGH7wQVMBGKG5NH");

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      await emailjs.send(
        "service_o0el11i",
        "template_ocj9gff",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }
      );

      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setTimeout(() => {
        setSuccess(false);
      }, 5000);

    } catch (error) {
      console.error("EmailJS Error:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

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

              <FaEnvelope className="contact-icon" />

              <a
                href="mailto:moumntari5@gmail.com"
                style={{
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                moumntari5@gmail.com
              </a>

            </div>

            <div>

              <FaPhoneAlt className="contact-icon" />

              <span>
                03175779367
              </span>

            </div>

            <div>

              <FaMapMarkerAlt className="contact-icon" />

              <span>
                COMSATS Road, Abbottabad
              </span>

            </div>

          </div>

          <div className="social-links">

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

        <div className="contact-right">

          {/* Success Message */}
          {success && (
            <div className="success-msg">
              ✓ Message sent successfully!
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="error-msg">
              Something went wrong. Please try again.
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button
              type="submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;