import "./Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Personal Portfolio",
    description:
      "A modern responsive portfolio built using React, Framer Motion and React Icons.",
    tech: "React • CSS • Framer Motion",
    github: "https://github.com/SANNKUMARSAH",
    live: "#",
  },
  {
    title: "Myntra Clone",
    description:
      "Responsive e-commerce frontend inspired by Myntra using HTML, CSS and JavaScript.",
    tech: "HTML • CSS • JavaScript",
    github: "https://github.com/SANNKUMARSAH",
    live: "#",
  },
  {
    title: "Online Food Ordering System",
    description:
      "Full Stack MERN application with authentication, menu, cart and ordering features.",
    tech: "React • Node • Express • MongoDB",
    github: "https://github.com/SANNKUMARSAH",
    live: "#",
  },
  {
    title: "Virtual Voice Assistant",
    description:
      "Python based voice assistant using Speech Recognition and Text-to-Speech.",
    tech: "Python",
    github: "https://github.com/SANNKUMARSAH",
    live: "#",
  },
  {
    title: "Library Management System",
    description:
      "Library management software with CRUD operations and database integration.",
    tech: "Java • MySQL",
    github: "https://github.com/SANNKUMARSAH",
    live: "#",
  },
  {
    title: "Recycling Waste Management",
    description:
      "Waste collection platform where users can submit recyclable materials online.",
    tech: "React • Node • MongoDB",
    github: "https://github.com/SANNKUMARSAH",
    live: "#",
  },
];

const Projects = () => {
  return (
    <section className="projects" id="projects">

      <h2>Projects</h2>

      <p className="project-subtitle">
        Some projects I've built while learning and improving my skills.
      </p>

      <div className="project-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <div className="project-image">
              Project {index + 1}
            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <span>{project.tech}</span>

              <div className="project-buttons">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub /> GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaExternalLinkAlt /> Live
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Projects;