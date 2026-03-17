import React from 'react'

export default function Hero() {
  // Simple typewriter-like effect using CSS animation
  return (
    <section className="hero" aria-label="Hero section">
      <div className="boot-logo" aria-label="boot sequence"/>
      <h1 className="name">Uddissh Verma</h1>
      <p className="tag">Builder. Tinkerer. Engineer in progress.</p>
      <div className="cta">
        <a href="#projects" className="btn">View Projects</a>
        <a href="#contact" className="btn secondary">Contact</a>
      </div>
    </section>
  )
}
