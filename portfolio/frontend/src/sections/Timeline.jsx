import React from 'react'

export default function Timeline(){
  const events = [
    { year: '2024', text: 'Started robotics journey with ESP32 + OpenCV' },
    { year: '2025', text: 'Built SHARK Rover concept with ESP-NOW mesh' },
    { year: '2025', text: 'Launched Connected Pet Ecosystem MVP' },
  ]
  return (
    <section id="timeline" className="section" aria-label="Timeline">
      <h2>Timeline</h2>
      <ul className="timeline-list">
        {events.map((e,i)=> (
          <li key={i} className="timeline-item">
            <span className="year">{e.year}</span>
            <span className="text">{e.text}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
