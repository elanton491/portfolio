import { useLayoutEffect, useSyncExternalStore } from 'react'
import Portfolio from '../pages/Portfolio'
import Resume from '../pages/Resume'
import { resumeHref } from '../routing/routes'
import Background from './Background'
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

function App() {
  const showResume = useSyncExternalStore(subscribeToHashChange, isResumeRoute)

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
      {showResume ? <Resume /> : <><Header /><Portfolio /></>}
      <PortfolioChat />
    </>
  )
}

export default App
