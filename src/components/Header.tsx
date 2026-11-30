
import { profile } from '../content/profile'
import portrait from '../assets/portrait.jpg'
import { sectionIds } from '../routing/routes'

function Header() {

  return (
    <header className="site-header" id={sectionIds.home}>
      <div className="header-intro">
        <h1 className="header-name">Eric <span>Lanton</span></h1>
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
