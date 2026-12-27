import Hero from "./components/Hero";
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Certifications from './components/Certifications';

export default function App() {
  return (
    <main>
      <Hero />
      <Projects />
      <Skills />
      <Education />
      <Certifications />
      <Contact />
    </main>
  );
}
