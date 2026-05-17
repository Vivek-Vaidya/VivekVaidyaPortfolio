import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import Experience from './sections/Experience.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import Impact from './sections/Impact.jsx'
import Education from './sections/Education.jsx'
import Awards from './sections/Awards.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Impact />
        <Education />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
