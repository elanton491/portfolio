import { useEffect, useRef, useState } from 'react'
import { resumeHref, sectionHref } from '../routing/routes'
import '../styles/PortfolioChat.scss'

const topics = [
  {
    question: 'What does Eric build?',
    answer: 'At Oxy, Eric builds AI agents, MCP tools, and Python services.',
    href: sectionHref('work'),
    link: 'Explore selected work',
  },
  {
    question: 'What’s Eric’s experience?',
    answer: 'Eric works in Senior Data Operations at Oxy. He previously worked on business intelligence and product training at Yes Energy.',
    href: resumeHref,
    link: 'View résumé',
  },
  {
    question: 'How can I get in touch?',
    answer: 'You can email Eric or connect with him on LinkedIn using the links in the contact section.',
    href: sectionHref('contact'),
    link: 'Visit contact section',
  },
]

function ChatIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3A7.5 7.5 0 1 1 20 11.5Z" />
      <path d="M9 11.5h.01m3.5 0h.01m3.5 0h.01" strokeWidth="2.6" />
    </svg>
  )
}

export default function PortfolioChat() {
  const [open, setOpen] = useState(false)
  const [topic, setTopic] = useState<(typeof topics)[number]>()
  const launcher = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) closeButton.current?.focus()
  }, [open])

  function closeChat() {
    setOpen(false)
    launcher.current?.focus()
  }

  return (
    <div className="portfolio-chat" onKeyDown={(event) => {
      if (open && event.key === 'Escape') closeChat()
    }}>
      <section id="portfolio-chat-panel" className="portfolio-chat__panel" aria-labelledby="portfolio-chat-title" hidden={!open}>
        <header className="portfolio-chat__header">
          <span className="portfolio-chat__avatar"><ChatIcon /></span>
          <h2 id="portfolio-chat-title">Portfolio assistant</h2>
          <button ref={closeButton} className="portfolio-chat__close" type="button" aria-label="Close chat" onClick={closeChat}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        <div className="portfolio-chat__body">
          <p className="portfolio-chat__message">Hi! Choose a question to learn more about Eric and his work.</p>
          <div className="portfolio-chat__topics" aria-label="Suggested questions" role="group">
            {topics.map((item) => (
              <button type="button" key={item.question} aria-pressed={topic === item} onClick={() => setTopic(item)}>
                {item.question}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {topic && (
              <div className="portfolio-chat__message portfolio-chat__reply">
                <p>{topic.answer}</p>
                <a href={topic.href} onClick={closeChat}>{topic.link}</a>
              </div>
            )}
          </div>
        </div>
      </section>
      <button ref={launcher} className="portfolio-chat__launcher" type="button" aria-controls="portfolio-chat-panel" aria-expanded={open} onClick={() => setOpen(!open)}>
        <ChatIcon />
        <span>Chat</span>
      </button>
    </div>
  )
}
