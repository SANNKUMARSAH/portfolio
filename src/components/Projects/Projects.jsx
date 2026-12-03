import "./Projects.css";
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
    title: "ShopEase Marketplace",
    description: "An e-commerce catalog with product search, category filters, sorting and product details.",
    tech: "HTML · CSS · JavaScript",
    source: github + "E-Commerce-Website",
    live: "https://shopease-catalog-demo.onrender.com",
    label: "Catalog demo",
  },
  {
    title: "Voxa Virtual Assistant",
    description: "A Python web assistant with microphone input, Gemini-powered answers and spoken replies.",
    tech: "Python · JavaScript · Gemini",
    source: github + "virtual-assistant-ai",
    live: "https://sanni-virtual-assistant-us.onrender.com",
  },
  {
    title: "Recycling Management System",
    description: "A frontend prototype for browsing recyclable materials and trying a sample pickup form.",
    tech: "React · CSS",
    source: github + "Recycling-Website",
    live: "https://sanni-recycling-demo.onrender.com",
    label: "Frontend demo",
  },
  {
    title: "Personal Portfolio",
    description: "A responsive site presenting projects, experience, education and certificates.",
    tech: "React · CSS · Framer Motion",
    source: github + "portfolio",
    live: "https://portfolio-6pgk.vercel.app/",
  },
  {
    title: "Library Management System",
    description: "An academic project for managing library records with database-backed CRUD operations.",
    tech: "Java · MySQL",
  },
  {
    title: "Myntra-Inspired Storefront",
    description: "A responsive storefront built as a frontend practice project.",
    tech: "HTML · CSS · JavaScript",
  },
  {
    title: "Anniversary Website",
    description: "A personal event website with a photo gallery and animated effects.",
    tech: "HTML · CSS · JavaScript",
    status: "Private project",
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <div className="project-grid">
        {projects.map(({ title, description, tech, source, live, label, status }) => (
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
                  <p className="project-status">{status || "Live demo unavailable"}</p>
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
