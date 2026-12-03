import "./Footer.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <div className="footer-content">

        <h2>Sanni Kumar</h2>

        <p>
          MERN Stack Developer | AI Enthusiast | Problem Solver
        </p>

        <div className="footer-social">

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

          <a href="mailto:sannibtech2022@gmail.com">
            <FaEnvelope />
          </a>

        </div>

        <button
          className="top-btn"
          onClick={scrollTop}
        >
          <FaArrowUp />
        </button>

        <hr />

        <p className="copyright">
          © 2026 Sanni Kumar. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;
