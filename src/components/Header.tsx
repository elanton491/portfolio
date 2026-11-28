import { useState } from 'react'
import portrait from '../assets/portrait.jpg'
import { sectionIds } from '../routing/routes'

function Header() {
  const [count, setCount] = useState(0)

  return (
    <header className="site-header" id={sectionIds.home}>
      <div className="header-intro">
        <h1>Eric Lanton</h1>
        <p>
          <code>Advisor Data Ops</code>
        </p>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </div>
      <div className="portrait">
        <img src={portrait} width="480" height="720" alt="Eric Lanton" />
      </div>
    </header>
  )
}

export default Header
