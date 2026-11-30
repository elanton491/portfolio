import { resumeHref, sectionHref } from '../routing/routes'
import '../styles/Navbar.scss'

const links = [
  { label: 'Work', href: sectionHref('work') },
  { label: 'About', href: sectionHref('about') },
  { label: 'Documentation', href: sectionHref('documentation') },
  { label: 'Résumé', href: resumeHref },
]

function Navbar({ showResume }: { showResume: boolean }) {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="navbar__brand" href={sectionHref('home')} aria-label="Eric Lanton, home">
        el<span>.</span>
      </a>
      <ul>
        {links.map(({ label, href }) => (
          <li key={href}>
            <a href={href} aria-current={showResume && href === resumeHref ? 'page' : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <a className="navbar__action" href={sectionHref('contact')}>
        Contact <span aria-hidden="true">↗</span>
      </a>
    </nav>
  )
}

export default Navbar
