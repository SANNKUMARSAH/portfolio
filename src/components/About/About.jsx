import "./About.css";
import { FaMicrophone, FaCode, FaLaptopCode } from "react-icons/fa";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="about" id="about">

      <motion.div
        className="about-title"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2>About Me</h2>
      </motion.div>

      <div className="about-container">

        {/* Left Side */}
        <motion.div
          className="about-left"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3>Full Stack Developer</h3>

          <p>
            I'm <span>Sanni Kumar</span>, a B.Tech graduate in Computer Science and Engineering. I build web applications using React, TypeScript, Node.js and Express, with MongoDB or PostgreSQL for data storage.
          </p>

          <p>
            My work includes CRM portals, authentication, role-based access and API testing. I built Voxa, a Python voice assistant that uses Gemini to answer questions and read replies aloud.
          </p>

          <div className="about-info">
            <div><strong>Name:</strong> Sanni Kumar</div>
            <div><strong>Email:</strong> sannibtech2022@gmail.com</div>
            <div><strong>Location:</strong> Bihar, India</div>
            <div><strong>Degree:</strong> B.Tech (CSE)</div>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="about-right"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >


          <div className="card">
            <FaLaptopCode />
            <h3>Web Development</h3>
            <p>Responsive interfaces and REST APIs for storefronts and business dashboards.</p>
          </div>

          <div className="card">
            <FaCode />
            <h3>CRM Development &amp; Testing</h3>
            <p>Experience with CRM portals, access controls and frontend-to-API workflows.</p>
          </div>

          <div className="card">
            <FaMicrophone />
            <h3>AI Integration</h3>
            <p>Gemini API integration, microphone input and text-to-speech in Voxa.</p>
          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default About;
