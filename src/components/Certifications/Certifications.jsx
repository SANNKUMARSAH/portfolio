import "./Certifications.css";
import { FaCertificate } from "react-icons/fa";

const certificates = [
  {
    title: "Python Web Developer",
    issuer: "Infosys Foundation and ICT Academy",
    preview: "/certificates/python-web-developer.webp",
    year: "2025",
  },
  {
    title: "Digital Productivity with AI",
    issuer: "Passport to Earning (P2E) Skills",
    preview: "/certificates/digital-productivity-with-ai.webp",
    year: "2025",
  },
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    year: "2025",
  },
  {
    title: "JavaScript Algorithms & Data Structures",
    issuer: "freeCodeCamp",
    year: "2025",
  },
  {
    title: "Full Stack Web Development (MERN)",
    issuer: "freeCodeCamp",
    year: "2025",
  },
  {
    title: "Python Programming",
    issuer: "Infosys Springboard",
    year: "2025",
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

        {certificates.map((item) => (

          <div className="certificate-card" key={item.title}>

            {item.preview ? (
              <a className="certificate-preview" href={item.preview} target="_blank" rel="noreferrer">
                <img src={item.preview} alt={`Open redacted ${item.title} certificate`} loading="lazy" />
              </a>
            ) : (
              <FaCertificate className="certificate-icon" aria-hidden="true" />
            )}

            <h3>{item.title}</h3>

            <h4>{item.issuer}</h4>

            <span>{item.year}</span>

            {item.preview ? (
              <a className="certificate-view" href={item.preview} target="_blank" rel="noreferrer">
                View redacted certificate
              </a>
            ) : (
              <p className="certificate-note">Certificate preview unavailable</p>
            )}

          </div>

        ))}

      </div>

    </section>
  );
};

export default Certifications;