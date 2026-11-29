import { useState } from 'react'
import '../styles/ProjectSkills.scss'

const skills = [
  { name: 'Python', mark: 'PY', detail: 'Data preparation, analysis, and model experiments.' },
  { name: 'PyTorch', mark: 'PT', detail: 'Training and evaluating neural networks.' },
  { name: 'scikit-learn', mark: 'SK', detail: 'Baseline models, preprocessing, and evaluation.' },
  { name: 'LLMs', mark: 'LM', detail: 'Prompting and evaluating generated answers.' },
  { name: 'RAG', mark: 'RG', detail: 'Answering questions with retrieved source material.' },
  { name: 'Embeddings', mark: 'EM', detail: 'Representing text for semantic search.' },
  { name: 'FastAPI', mark: 'API', detail: 'Serving models and data through HTTP endpoints.' },
  { name: 'Docker', mark: 'DK', detail: 'Packaging services with their runtime dependencies.' },
  { name: 'PostgreSQL', mark: 'SQL', detail: 'Storing and querying structured application data.' },
]

export default function ProjectSkills() {
  const [selected, setSelected] = useState(skills[0])
  const [preview, setPreview] = useState<(typeof skills)[number]>()
  const active = preview ?? selected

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
            data-active={active === skill}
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
