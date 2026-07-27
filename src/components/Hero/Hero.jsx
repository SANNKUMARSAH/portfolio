import "./Hero.css";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaDownload, FaEye } from "react-icons/fa";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-left">

        <motion.h3
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hello, I'm
        </motion.h3>

        <motion.h1
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          Sanni Kumar
        </motion.h1>

        <TypeAnimation
          sequence={[
            "Software Developer",
            1500,
            "MERN Stack Developer",
            1500,
            "Python Developer",
            1500,
            "AI Enthusiast",
            1500,
          ]}
          wrapper="h2"
          repeat={Infinity}
          speed={50}
        />

        <p>
          Passionate Computer Science Engineer specializing in MERN Stack,
          Python, XML technologies, and problem solving. I love building
          modern, responsive, and user-friendly web applications.
        </p>

        {/* Buttons */}
        <div className="hero-buttons">

          <a href="#contact">
            <button className="btn-secondary">
              Contact Me
            </button>
          </a>

          <a
            href="/Sanni_Kumar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="btn-primary">
              <FaEye /> View Resume
            </button>
          </a>

          <a
            href="/Sanni_Kumar_Resume.pdf"
            download
          >
            <button className="btn-download">
              <FaDownload /> Download Resume
            </button>
          </a>

        </div>

        {/* Social Icons */}
        <div className="hero-social">

          <a
            href="https://github.com/SANNKUMARSAH"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/sanni-kumar-542994211"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <img src="/profile.png" alt="Sanni Kumar" />
      </motion.div>

    </section>
  );
};

export default Hero;