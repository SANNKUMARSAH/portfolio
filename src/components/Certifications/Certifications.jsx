import "./Certifications.css";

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
    title: "Data Structures & Algorithms using C",
    issuer: "Wave Techtronics",
    preview: "/certificates/dsa-with-c.webp",
    year: "June–July 2025",
  },
  {
    title: "Game Night Edition · Certificate of Participation",
    issuer: "Google Student Campus Ambassador Program",
    preview: "/certificates/game-night.webp",
    year: "April 2026",
  },
  {
    title: "AI Tools & Claude Workshop",
    issuer: "be10x",
    preview: "/certificates/ai-tools-workshop.webp",
    year: "August 2026",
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

            <h3>{item.title}</h3>

            <h4>{item.issuer}</h4>

            <span>{item.year}</span>

            <details className="certificate-disclosure">
              <summary className="certificate-view">Certificate preview</summary>
              <a className="certificate-preview" href={item.preview} target="_blank" rel="noreferrer">
                <img src={item.preview} alt={`Open full-size redacted ${item.title} certificate`} loading="lazy" />
              </a>
            </details>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Certifications;
