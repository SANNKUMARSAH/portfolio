import "./Education.css";
import { FaGraduationCap } from "react-icons/fa";

const Education = () => {
  return (
    <section className="education" id="education">

      <h2>Education</h2>
      <p className="education-subtitle">
        My academic journey.
      </p>

      <div className="education-container">

        <div className="education-card">

          <div className="icon">
            <FaGraduationCap />
          </div>

          <h3>B.Tech - Computer Science Engineering</h3>

          <h4>Dev Bhoomi Uttarakhand University</h4>

          <span>2022 - 2026 · CGPA 7.24/10</span>

          <p>
            Completed a B.Tech in Computer Science and Engineering
            with a focus on Web Development, Artificial Intelligence,
            Database Management, Operating Systems and Data Structures.
          </p>

        </div>

        <div className="education-card">

          <div className="icon">
            <FaGraduationCap />
          </div>

          <h3>Higher Secondary (12th)</h3>

          <h4>M.R.P.D College Chandchaur</h4>

          <span>2020 - 2022</span>

          <p>
            Science Stream with Physics, Chemistry and Mathematics.
          </p>

        </div>

        <div className="education-card">

          <div className="icon">
            <FaGraduationCap />
          </div>

          <h3>Secondary (10th)</h3>

          <h4>Dr. R.M.L High School</h4>

          <span>2020</span>

          <p>
            Successfully completed secondary education under BSEB Board.
          </p>

        </div>

      </div>

    </section>
  );
};

export default Education;
