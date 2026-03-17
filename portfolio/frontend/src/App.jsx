import React from 'react'
import Hero from './components/Hero.jsx'
import About from './sections/About.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import Timeline from './sections/Timeline.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

export default function App() {
  return (
    <div className="portfolio-root" aria-label="Portfolio of Uddissh Verma">
      <header className="topbar" aria-label="Site header">
        <nav className="nav">
          <span className="brand">UDDISS H</span>
          <div className="nav-links" aria-label="Main navigation">
            <a href="#hero">Home</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>
      <main>
        <section id="hero"><Hero /></section>
        <section id="about"><About /></section>
        <section id="projects"><Projects /></section>
        <section id="skills"><Skills /></section>
        <section id="timeline"><Timeline /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
    </div>
  )
}
