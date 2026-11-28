import { sectionHref, sectionIds } from '../routing/routes'
import '../styles/Portfolio.scss'

const experience = [
  ['Senior AI Engineer', 'Applied AI and product engineering'],
  ['Machine Learning Engineer', 'Model development and evaluation'],
  ['Research Engineer', 'Experimentation and prototyping'],
]

const toolkit = [
  { name: 'Generative AI', description: 'Retrieval, prompting, and evaluation.', tools: 'LLMs · RAG · Embeddings' },
  { name: 'Machine learning', description: 'Experiments, training, and model serving.', tools: 'Python · PyTorch · scikit-learn' },
  { name: 'Production systems', description: 'APIs, deployment, and observability.', tools: 'FastAPI · Docker · PostgreSQL' },
]

function Portfolio() {
  return (
    <div className="portfolio">
      <main>
        <section className="portfolio-section" id={sectionIds.work}>
          <p className="section-label">Selected work · Concepts</p>
          <h2>From possibility to production.</h2>
          <p>A few examples of what applied AI can look like in practice.</p>

          <div className="project-grid">
            <article className="portfolio-card project-feature">
              <div>
                <p className="section-label">Featured concept</p>
                <h3>Knowledge, without the search.</h3>
                <p>A search assistant that answers questions from internal documents and surfaces the source.</p>
                <ul className="project-tags"><li>RAG</li><li>Embeddings</li><li>Search</li></ul>
              </div>
              <div className="project-preview">
                <p className="preview-label">Workspace assistant</p>
                <strong>What changed in our onboarding process?</strong>
                <div className="preview-answer">
                  The example checklist adds an access review before the first team handoff.
                  <small>Source · Onboarding guide</small>
                </div>
              </div>
            </article>

            <article className="portfolio-card">
              <div className="project-preview">
                <p className="preview-label">Request volume · Sample data</p>
                <div className="preview-bars" aria-hidden="true">
                  {[24, 38, 30, 49, 65, 47, 71, 89, 77, 100].map((height) => (
                    <span key={height} style={{ height: height + '%' }} />
                  ))}
                </div>
              </div>
              <h3>Sentinel</h3>
              <p>A dashboard concept for tracking request volume and spotting changes in model behavior.</p>
              <ul className="project-tags"><li>Monitoring</li><li>Telemetry</li></ul>
            </article>

            <article className="portfolio-card">
              <div className="project-preview">
                <p className="preview-label">Model status · Sample data</p>
                <dl className="preview-metrics">
                  <div><dt>Latency</dt><dd>124 ms</dd></div>
                  <div><dt>Uptime</dt><dd>99.9%</dd></div>
                  <div><dt>Version</dt><dd>v2.4</dd></div>
                </dl>
              </div>
              <h3>Inference</h3>
              <p>A model serving interface for inspecting deployments and comparing performance.</p>
              <ul className="project-tags"><li>Serving</li><li>APIs</li></ul>
            </article>
          </div>
        </section>

        <section className="portfolio-section about-section" id={sectionIds.about}>
          <div>
            <p className="section-label">About</p>
            <h2>Curious by nature.<br />Engineer by practice.</h2>
            <p>I’m Eric, and I’m interested in how software and machine learning can solve practical problems.</p>
            <p>I enjoy taking an idea from a first prototype to something people can use and maintain.</p>
          </div>
          <div className="portfolio-card">
            <h3 className="section-label">Example experience</h3>
            <ul className="experience-list">
              {experience.map(([role, focus]) => (
                <li key={role}><strong>{role}</strong><p>{focus}</p></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="portfolio-section" id={sectionIds.toolkit}>
          <p className="section-label">Toolkit</p>
          <h2>The right tools. Thoughtfully applied.</h2>
          <div className="toolkit-grid">
            {toolkit.map(({ name, description, tools }) => (
              <article className="portfolio-card" key={name}>
                <h3>{name}</h3>
                <p>{description}</p>
                <p className="toolkit-tools">{tools}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-section" id={sectionIds.writing}>
          <p className="section-label">Field notes</p>
          <h2>Learning out loud.</h2>
          <div className="writing-grid">
            <article>
              <p className="section-label">Retrieval · Draft</p>
              <h3>RAG is easy. Reliable RAG is not.</h3>
              <p>What to measure when a retrieval demo becomes a feature people rely on.</p>
            </article>
            <article>
              <p className="section-label">Engineering · Draft</p>
              <h3>The best model isn’t always the biggest.</h3>
              <p>How latency, cost, and evaluation shape the choice of a model.</p>
            </article>
          </div>
        </section>

        <section className="contact-panel" id={sectionIds.contact}>
          <p className="section-label">Get in touch</p>
          <h2>Let’s build something<br />worth building.</h2>
          <p>Have a project or an idea to share?</p>
          <details>
            <summary>Start a conversation</summary>
            <p>Contact details will be added here.</p>
          </details>
        </section>
      </main>

      <footer className="portfolio-footer">
        <small>© Eric Lanton</small>
        <nav aria-label="Footer navigation">
          <a href={sectionHref('work')}>Work</a>
          <a href={sectionHref('writing')}>Writing</a>
          <a href={sectionHref('home')}>Back to top ↑</a>
        </nav>
      </footer>
    </div>
  )
}

export default Portfolio
