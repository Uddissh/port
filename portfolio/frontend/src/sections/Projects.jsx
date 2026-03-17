import React from 'react'
import projects from '../data/projects.js'

export default function Projects() {
  return (
    <section id="projects" className="section" aria-label="Projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map(p => (
          <article key={p.id} className="card">
            <h3>{p.title}</h3>
            <p className="description">{p.description}</p>
            <div className="tags">
              {p.stack.map((t,i) => (
                <span key={i} className="tag">{t}</span>
              ))}
            </div>
            <div className="card-links">
              {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Demo</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
