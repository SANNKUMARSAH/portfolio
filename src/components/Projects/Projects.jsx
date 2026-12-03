import "./Projects.css";
import { useState } from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const github = "https://github.com/SANNKUMARSAH/";

const projects = [
  {
    title: "DIALOR Calling",
    description: "A browser-based CRM for managing leads, contacts, follow-ups and call history.",
    tech: "TypeScript · Node.js · Supabase",
    source: github + "DIALOR-CALLING",
    live: "https://dialor-calling.onrender.com",
  },
  {
    title: "Office ERP System",
    description: "An operations dashboard covering employees, attendance, tasks and customer records.",
    tech: "HTML · CSS · JavaScript",
    source: github + "Office-ERP-System",
    live: "https://sanni-office-erp.onrender.com/dashboard.html?demo=1",
    label: "Read-only demo",
  },
  {
    title: "Online Food Ordering System",
    description: "A food storefront with menu filters, a cart and a demo checkout.",
    tech: "React · Express · MongoDB",
    source: github + "Online-Food-Ordering-System",
    live: "https://foodexpress-online-ordering.onrender.com",
  },
  {
    title: "E-Commerce Website",
    description: "The original e-commerce storefront with product browsing, cart and checkout screens.",
    tech: "HTML · CSS · JavaScript",
    source: github + "E-Commerce-Website/tree/original-code",
    live: "https://shopease-original.onrender.com",
    label: "Frontend preview",
  },
  {
    title: "Voxa Virtual Assistant",
    description: "A Python web assistant with microphone input, Gemini-powered answers and spoken replies.",
    tech: "Python · JavaScript · Gemini",
    source: github + "virtual-assistant-ai",
    live: "https://sanni-virtual-assistant-us.onrender.com",
  },
  {
    title: "Library Management System",
    description: "An academic project for managing library records with database-backed CRUD operations.",
    tech: "Java · MySQL",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const shownProjects = filter === "live" ? projects.filter((project) => project.live) : projects;

  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <div className="project-filters" role="group" aria-label="Filter projects">
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All projects</button>
        <button type="button" aria-pressed={filter === "live"} onClick={() => setFilter("live")}>Live demos</button>
      </div>
      <div className="project-grid">
        {shownProjects.map(({ title, description, tech, source, live, label }) => (
          <article className="project-card" key={title}>
            <div className="project-content">
              <h3>{title}</h3>
              <p>{description}</p>
              <span>{tech}</span>
              <div className="project-buttons">
                {live ? (
                  <a href={live} target="_blank" rel="noreferrer" aria-label={`${label || "Live demo"} for ${title}`}>
                    <FaExternalLinkAlt aria-hidden="true" /> {label || "Live demo"}
                  </a>
                ) : (
                  <p className="project-status">Live demo unavailable</p>
                )}
                {source && (
                  <a href={source} target="_blank" rel="noreferrer" aria-label={`GitHub repository for ${title}`}>
                    <FaGithub aria-hidden="true" /> GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
