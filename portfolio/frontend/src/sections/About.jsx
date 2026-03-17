import React from 'react'

export default function About() {
  return (
    <section className="section about" aria-label="About">
      <h2>About</h2>
      <div className="section-content">
        <div className="photo-placeholder" aria-label="photo placeholder"></div>
        <div className="bio">
          <p>Class 12 ISC student at City Montessori School, Lucknow. Passionate about hardware-first, software-complete engineering. Active junior robotics club mentor building real systems and infrastructure in a home lab.
          </p>
          <ul className="facts">
            <li>Location: Lucknow / Kanpur, Uttar Pradesh</li>
            <li>Interests: Robotics, AI, Computer Vision, Embedded Systems</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
