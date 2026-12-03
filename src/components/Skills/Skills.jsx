import "./Skills.css";
import { FaCode, FaDatabase, FaMicrophone, FaServer, FaTools } from "react-icons/fa";

const groups = [
  {
    title: "Frontend",
    icon: FaCode,
    skills: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    project: { title: "Food Ordering", url: "https://foodexpress-online-ordering.onrender.com" },
  },
  {
    title: "Backend & APIs",
    icon: FaServer,
    skills: ["Node.js", "Express", "REST APIs", "Authentication", "Role-based access control"],
    project: { title: "DIALOR Calling", url: "https://dialor-calling.onrender.com" },
  },
  {
    title: "Databases",
    icon: FaDatabase,
    skills: ["MongoDB", "PostgreSQL", "Supabase", "MySQL"],
  },
  {
    title: "AI Integration",
    icon: FaMicrophone,
    skills: ["Python", "Gemini API", "Speech Recognition", "Text-to-Speech"],
    project: { title: "Voxa Virtual Assistant", url: "https://sanni-virtual-assistant-us.onrender.com" },
  },
  {
    title: "Testing & Deployment",
    icon: FaTools,
    skills: ["API Testing", "Git & GitHub", "Render", "Vercel"],
  },
];

export default function Skills() {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">My Skills</h2>
      <div className="skills-grid">
        {groups.map(({ title, icon: Icon, skills, project }) => (
          <article className="skill-card" key={title}>
            <h3><Icon aria-hidden="true" /> {title}</h3>
            <ul className="skill-tags" aria-label={title}>
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
            {project && (
              <a className="skill-project" href={project.url} target="_blank" rel="noreferrer">
                View {project.title}
              </a>
            )}
          </article>
        ))}
      </div>
      <p className="skill-languages"><strong>Additional languages:</strong> Java, C, C++</p>
    </section>
  );
}
