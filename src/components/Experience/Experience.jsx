import "./Experience.css";
import { FaLaptopCode, FaGraduationCap } from "react-icons/fa";

const Experience = () => {
  return (
    <section className="experience" id="experience">
      <h2>Experience</h2>
      <p className="exp-subtitle">
        My learning journey and practical experience.
      </p>

      <div className="timeline">

        <div className="timeline-item">
          <div className="timeline-icon">
            <FaGraduationCap />
          </div>

          <div className="timeline-content">
            <h3>B.Tech in Computer Science Engineering</h3>
            <span>2022 – 2026</span>

            <p>
              Dev Bhoomi Uttarakhand University.
              Studying Data Structures, Algorithms,
              Web Development, Database Management Systems,
              Operating Systems and Artificial Intelligence.
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-icon">
            <FaLaptopCode />
          </div>

          <div className="timeline-content">
            <h3>Personal Projects & Self Learning</h3>
            <span>2024 – Present</span>

            <p>
              Built MERN Stack applications, solved LeetCode problems,
              created responsive websites, REST APIs, and continuously
              learning modern web technologies.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;