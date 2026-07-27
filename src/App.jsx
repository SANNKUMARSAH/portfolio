import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Education from "./components/Education/Education";
import Certifications from "./components/Certifications/Certifications";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import BackToTop from "./components/BackToTop/BackToTop";
import GitHub from "./components/GitHub/GitHub";
import Leetcode from "./components/Leetcode/Leetcode";
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
       <Projects />
       <Leetcode />
       <GitHub />
       <Education />
       <Certifications />
       <Contact />
       <Footer />
      <ScrollProgress />
      <BackToTop /> 
    </>
  );
}

export default App;