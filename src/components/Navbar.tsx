import { sectionHref } from '../routing/routes'
import '../styles/Navbar.scss'

const links = [
  { label: 'Work', href: sectionHref('work') },
  { label: 'About', href: sectionHref('about') },
  { label: 'Writing', href: sectionHref('writing') },
]

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="navbar__brand" href={sectionHref('home')} aria-label="Eric Lanton, home">
        el<span>.</span>
      </a>
      <ul>
        {links.map(({ label, href }) => (
          <li key={href}>
            <a href={href}>{label}</a>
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
