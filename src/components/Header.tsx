
import { profile } from '../content/profile'
import portrait from '../assets/portrait.jpg'
import { sectionIds } from '../routing/routes'

function Header({ name, nameLength }: { name: string; nameLength: number }) {
  const lastNameStart = name.indexOf(' ') + 1
  const typing = nameLength < name.length

  return (
    <header className="site-header" id={sectionIds.home}>
      <div className="header-intro">
        <h1 className="header-name" aria-label={name}>
          <span className="header-name__size" aria-hidden="true">{name}</span>
          <span className="header-name__display" aria-hidden="true">
            {name.slice(0, Math.min(lastNameStart, nameLength))}
            <span className="header-name__surname">{name.slice(lastNameStart, nameLength)}</span>
            {typing && <span className="header-name__cursor" />}
          </span>
        </h1>
        <p>
          <code>{profile.role}</code>
        </p>
        <p>{profile.focus}</p>
      </div>
      <div className="portrait">
        <img src={portrait} width="480" height="720" alt="Eric Lanton" />
      </div>
    </header>
  )
}

export default Header
