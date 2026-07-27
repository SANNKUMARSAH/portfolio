import "./Navbar.css";
import { useState, useContext } from "react";
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from "../../context/ThemeContext";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  const { theme, toggleTheme } = useContext(ThemeContext);

  const closeMenu = () => setMenu(false);

  return (
    <nav className="navbar">

      <div className="logo">
        Sanni<span>.</span>
      </div>

      <ul className={menu ? "nav-links active" : "nav-links"}>
        <li><a href="#home" onClick={closeMenu}>Home</a></li>
        <li><a href="#about" onClick={closeMenu}>About</a></li>
        <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
        <li><a href="#experience" onClick={closeMenu}>Experience</a></li>
        <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
        <li><a href="#education" onClick={closeMenu}>Education</a></li>
        <li><a href="#certifications" onClick={closeMenu}>Certificates</a></li>
        <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
      </ul>

      {/* Theme Toggle */}
      <button
        className="theme-btn"
        onClick={toggleTheme}
      >
        {theme === "dark" ? <FaSun /> : <FaMoon />}
      </button>

      {/* Mobile Menu */}
      <div
        className="menu-icon"
        onClick={() => setMenu(!menu)}
      >
        {menu ? <FaTimes /> : <FaBars />}
      </div>

    </nav>
  );
};

export default Navbar;