import InferenceDashboard from '../components/InferenceDashboard'
import ProjectSkills from '../components/ProjectSkills'
import SiteHealthTicker from '../components/SiteHealthTicker'
import TileDetailsModal from '../components/modal/TileDetailsModal'
import { experience, profile } from '../content/profile'
import { resumeHref, sectionHref, sectionIds } from '../routing/routes'
import '../styles/Portfolio.scss'

const work = [
  {
    name: 'AI agents and MCP integrations',
    description: 'I build agents that use LLM tool calling to carry out multi-step workflows. I also build Model Context Protocol (MCP) servers and tools that give AI assistants access to data and services.',
    tags: ['LLM tool calling', 'MCP'],
    details: 'In a multi-step workflow, the agent can call a tool, inspect its result, and use that result to decide what to do next. An MCP server exposes the data and actions the assistant can use.',
  },
  {
    name: 'APIs and full-stack applications',
    description: 'I develop Python services and REST APIs with FastAPI, and build the interfaces that use them in Angular and React.',
    tags: ['Python', 'FastAPI', 'TypeScript'],
    details: 'I use FastAPI to define the endpoints a frontend calls. The API handles data and business logic, and the Angular or React interface turns responses into screens users can act on.',
  },
  {
    name: 'Production data quality',
    description: 'I investigate anomalies across linked production data systems and build reporting tools that help engineers review complex datasets.',
    tags: ['Data validation', 'Power BI', 'Excel'],
    details: 'When a value looks wrong, I trace it across the linked systems to see where the records diverge. Reports and scorecards give engineers a way to review those differences.',
  },
]

function Portfolio() {
  return (
    <div className="portfolio">
      <main>
        <section className="portfolio-section" id={sectionIds.work}>
          <h2>AI tooling and production data systems</h2>

          <div className="project-grid">
            {work.map(({ name, description, tags, details }, index) => (
              <article className={index === 0 ? 'portfolio-card work-feature' : 'portfolio-card'} key={name}>
                <TileDetailsModal title={name}><p>{details}</p></TileDetailsModal>
                <p>{description}</p>
                <ul className="project-tags">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-section about-section" id={sectionIds.about}>
          <div>
            <p className="section-label">About</p>
            <h2>I build software for engineering workflows</h2>
            <p>I’m Eric Lanton, a developer and data operations professional based in Denver. At Oxy, I work with engineers to analyze complex data and resolve issues in the systems they rely on.</p>
            <p>My earlier work at Yes Energy included SQL analysis, Tableau dashboards, and product training.</p>
            <a href={resumeHref}>View my résumé</a>
          </div>
          <div className="portfolio-card">
            <ul className="experience-list" aria-label="Professional experience">
              {experience.map(({ role, company, dates }) => (
                <li key={role}>
                  <strong>{role} · {company}</strong><br />
                  {dates}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="portfolio-section" id={sectionIds.projects}>
          <p className="section-label">Projects</p>
          <h2>Portfolio demos</h2>
          <div className="project-grid">
            <SiteHealthTicker />
            <article className="portfolio-card">
              <InferenceDashboard />
              <TileDetailsModal title="Inference dashboard demo">
                <p>Switch between 24-hour and 7-day views of sample inference data. The chart tracks p95 latency, the response time that 95% of requests meet or beat.</p>
              </TileDetailsModal>
              <p>Explore an example interface for inspecting model deployments and comparing performance.</p>
            </article>
          </div>
          <ProjectSkills />
        </section>

        <section className="portfolio-section" id={sectionIds.documentation}>
          <p className="section-label">Documentation</p>
          <h2>Technical documentation and training</h2>
          <div className="documentation-grid">
            <article>
              <TileDetailsModal title="Product training at Yes Energy">
                <p>I used Articulate Rise to build training modules for the flagship product, then tested and documented the modules before they were delivered.</p>
              </TileDetailsModal>
              <p>I built, tested, and documented training modules for Yes Energy’s flagship product using Articulate Rise.</p>
            </article>
          </div>
        </section>

        <section className="contact-panel" id={sectionIds.contact}>
          <p className="section-label">Contact</p>
          <h2>Let’s talk about your next engineering project</h2>
          <p>I’m interested in AI tooling, backend services, and the data systems they depend on.</p>
          <div className="contact-links">
            <a className="contact-primary" href={`mailto:${profile.email}`}>Email me</a>
            <a href={profile.linkedin}>Connect on LinkedIn</a>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <small>© Eric Lanton</small>
        <nav aria-label="Footer navigation">
          <a href={sectionHref('work')}>Work</a>
          <a href={resumeHref}>Résumé</a>
          <a href={sectionHref('home')}>Back to top</a>
        </nav>
      </footer>
    </div>
  )
}

export default Portfolio
