import "./About.css";
import { FaUserGraduate, FaCode, FaLaptopCode } from "react-icons/fa";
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
        <p>Get to know me better</p>
      </motion.div>

      <div className="about-container">

        {/* Left Side */}
        <motion.div
          className="about-left"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3>Who Am I?</h3>

          <p>
            I'm <span>Sanni Kumar</span>, a passionate Computer Science
            Engineering student who enjoys building modern web applications
            using React, Node.js, Express.js, MongoDB and Python.
          </p>

          <p>
            I love solving real-world problems, learning new technologies,
            and creating beautiful, responsive user interfaces.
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
            <p>Building responsive and modern web applications.</p>
          </div>

          <div className="card">
            <FaCode />
            <h3>Problem Solving</h3>
            <p>Strong interest in DSA, algorithms and coding challenges.</p>
          </div>

          <div className="card">
            <FaUserGraduate />
            <h3>Continuous Learning</h3>
            <p>Always learning new technologies and improving my skills.</p>
          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default About;