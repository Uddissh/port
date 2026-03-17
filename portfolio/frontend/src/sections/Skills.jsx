import React from 'react'

export default function Skills(){
  const sections = {
    'Embedded/Hardware': ['ESP32/ESP8266','Raspberry Pi','PCB Design','ESP-NOW'],
    'Web/Backend': ['React','Node.js','FastAPI','MongoDB'],
    'AI/ML': ['OpenCV','Mistral 7B (local)'],
    'DevOps/Infra': ['Docker','Nginx','Portainer'],
    'Security': ['Kali Linux','BlackArch','Penetration Testing']
  }
  return (
    <section id="skills" className="section" aria-label="Skills">
      <h2>Skills</h2>
      <div className="skills-grid">
        {Object.entries(sections).map(([cat, items]) => (
          <div key={cat} className="skill-category">
            <h3>{cat}</h3>
            <ul>
              {items.map((it,i)=> (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
