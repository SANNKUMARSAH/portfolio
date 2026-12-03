import "./Experience.css";
import { FaFileCode, FaLaptopCode } from "react-icons/fa";

const roles = [
  {
    title: "Full Stack Developer",
    organization: "Sysacs Technology Private Limited",
    icon: FaLaptopCode,
    description:
      "Worked on Owner and Admin portals for Sysacs Connect CRM, including authentication, role-based access control, and data migration. Tested API integrations, billing workflows, and UI behavior.",
  },
  {
    title: "XML Developer Intern",
    organization: "Way2Class",
    dates: "Feb 2026 – Apr 2026",
    icon: FaFileCode,
    description:
      "Converted PDF documentation into structured XML, checked data accuracy, and maintained digital records.",
  },
];

export default function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <p className="exp-subtitle">Professional experience and internships.</p>

      <div className="timeline">
        {roles.map(({ title, organization, dates, icon: Icon, description }) => (
          <article className="timeline-item" key={organization}>
            <div className="timeline-icon" aria-hidden="true">
              <Icon />
            </div>
            <div className="timeline-content">
              <h3>{title}</h3>
              <span>{organization}{dates && ` · ${dates}`}</span>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
