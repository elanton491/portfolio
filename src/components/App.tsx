import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react'
import Portfolio from '../pages/Portfolio'
import Resume from '../pages/Resume'
import { resumeHref } from '../routing/routes'
import Background, { hexagonStartMs } from './Background'
import Header from './Header'
import Navbar from './Navbar'
import PortfolioChat from './PortfolioChat'
import '../styles/App.scss'

function subscribeToHashChange(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function isResumeRoute() {
  return window.location.hash === resumeHref
}

const name = 'Eric Lanton'
const nameStartMs = hexagonStartMs - 175
const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function App() {
  const showResume = useSyncExternalStore(subscribeToHashChange, isResumeRoute)

  const [nameLength, setNameLength] = useState(() =>
    window.matchMedia(reducedMotionQuery).matches ? name.length : 0,
  )

  useEffect(() => {
    const preference = window.matchMedia(reducedMotionQuery)
    function finishForReducedMotion() {
      if (preference.matches) setNameLength(name.length)
    }
    preference.addEventListener('change', finishForReducedMotion)
    return () => preference.removeEventListener('change', finishForReducedMotion)
  }, [])

  useEffect(() => {
    if (nameLength >= name.length) return

    const timer = window.setTimeout(() => {
      setNameLength((length) => Math.min(length + 1, name.length))
    }, nameLength === 0 ? nameStartMs : 75)
    return () => window.clearTimeout(timer)
  }, [nameLength])

  useLayoutEffect(() => {
    if (showResume) {
      window.scrollTo(0, 0)
      document.getElementById('resume-title')?.focus({ preventScroll: true })
    } else {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    }
  }, [showResume])

  return (
    <>
      <Background />
      <Navbar showResume={showResume} />
      {showResume ? <Resume /> : <><Header name={name} nameLength={nameLength} /><Portfolio /></>}
      <PortfolioChat />
    </>
  )
}

export default App
