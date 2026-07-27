import "./Certifications.css";
import {
  FaCertificate,
  FaExternalLinkAlt,
} from "react-icons/fa";

const certificates = [
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    year: "2025",
    link: "#",
  },
  {
    title: "JavaScript Algorithms & Data Structures",
    issuer: "freeCodeCamp",
    year: "2025",
    link: "#",
  },
  {
    title: "Full Stack Web Development (MERN)",
    issuer: "freeCodeCamp",
    year: "2025",
    link: "#",
  },
  {
    title: "Python Programming",
    issuer: "Infosys Springboard",
    year: "2025",
    link: "#",
  },
];

const Certifications = () => {
  return (
    <section className="certifications" id="certifications">

      <h2>Certifications</h2>

      <p className="cert-subtitle">
        Courses and certifications that strengthened my skills.
      </p>

      <div className="certificate-grid">

        {certificates.map((item, index) => (

          <div className="certificate-card" key={index}>

            <FaCertificate className="certificate-icon" />

            <h3>{item.title}</h3>

            <h4>{item.issuer}</h4>

            <span>{item.year}</span>

            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
            >
              View Certificate
              <FaExternalLinkAlt />
            </a>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Certifications;