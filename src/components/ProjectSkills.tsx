import { useState } from 'react'
import '../styles/ProjectSkills.scss'

const skills = [
  { name: 'Python', mark: 'PY', detail: 'Developing back-end services and analyzing complex datasets.' },
  { name: 'FastAPI', mark: 'API', detail: 'Building Python services and REST APIs for web applications.' },
  { name: 'TypeScript', mark: 'TS', detail: 'Developing front ends in Angular and React.' },
  { name: 'LLM tool calling', mark: 'LLM', detail: 'Orchestrating multi-step workflows with AI agents.' },
  { name: 'MCP', mark: 'MCP', detail: 'Connecting AI assistants to data and services through MCP servers and tools.' },
  { name: 'SQL', mark: 'SQL', detail: 'Querying and validating large datasets.' },
  { name: 'Data validation', mark: 'DQ', detail: 'Investigating anomalies in linked production information systems.' },
  { name: 'Power BI', mark: 'BI', detail: 'Building dashboards and scorecards for engineering teams.' },
  { name: 'Tableau', mark: 'TAB', detail: 'Presenting trends and performance metrics through interactive dashboards.' },
]

export default function ProjectSkills() {
  const [selected, setSelected] = useState<(typeof skills)[number]>()
  const [preview, setPreview] = useState<(typeof skills)[number]>()
  const active = preview ?? selected ?? skills[0]

  return (
    <section className="project-skills" aria-labelledby="project-skills-title">
      <h3 id="project-skills-title">Skills</h3>
      <div className="project-skills__grid" role="group" aria-label="Project skills">
        {skills.map((skill) => (
          <button
            key={skill.name}
            type="button"
            aria-pressed={selected === skill}
            aria-controls="project-skill-detail"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setPreview(skill)
            }}
            onPointerLeave={() => setPreview(undefined)}
            onClick={() => {
              setSelected(skill)
              setPreview(undefined)
            }}
          >
            <span className="project-skills__mark" aria-hidden="true">{skill.mark}</span>
            <span>{skill.name}</span>
          </button>
        ))}
      </div>
      <p className="project-skills__detail" id="project-skill-detail" aria-live="polite">
        <strong>{active.name}</strong> · {active.detail}
      </p>
    </section>
  )
}
