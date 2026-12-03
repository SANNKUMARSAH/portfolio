import "./Hero.css";
import { FaArrowDown, FaDownload, FaEye, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-name">
      <div className="hero-left">
        <p className="hero-role">Full Stack Developer</p>
        <h1 id="hero-name">Sanni Kumar</h1>
        <p className="hero-intro">
          I build web applications, from CRM dashboards and storefronts to
          Gemini-powered voice assistants.
        </p>
        <div className="hero-buttons">
          <a className="hero-primary" href="#projects"><FaArrowDown aria-hidden="true" /> Explore projects</a>
          <a href="/Sanni_Kumar_Resume.pdf" target="_blank" rel="noreferrer"><FaEye aria-hidden="true" /> View resume</a>
          <a href="/Sanni_Kumar_Resume.pdf" download><FaDownload aria-hidden="true" /> Download resume</a>
        </div>
        <div className="hero-social">
          <a href="https://github.com/SANNKUMARSAH" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/sanni-kumar-542994271/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin aria-hidden="true" /></a>
          <a href="#contact">Contact me</a>
        </div>
      </div>
      <div className="hero-right">
        <img src="/profile.png" alt="Sanni Kumar" fetchPriority="high" />
      </div>
    </section>
  );
}
