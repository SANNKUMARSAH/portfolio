import "./Contact.css";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact" id="contact">

      <h2>Contact Me</h2>

      <p className="contact-subtitle">
        Feel free to contact me for internships, jobs or collaborations.
      </p>

      <div className="contact-container">

        {/* Left Side */}

        <div className="contact-info">

          <div className="info-box">
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <p>sannibtech2022@gmail.com</p>
            </div>
          </div>

          <div className="info-box">
            <FaPhone />
            <div>
              <h4>Phone</h4>
              <p>+91 9084697429</p>
            </div>
          </div>

          <div className="info-box">
            <FaMapMarkerAlt />
            <div>
              <h4>Location</h4>
              <p>Bihar, India</p>
            </div>
          </div>

          <div className="social-links">

            <a
              href="https://github.com/SANNKUMARSAH"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/sanni-kumar-542994271/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

        {/* Right Side */}

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
};

export default Contact;
