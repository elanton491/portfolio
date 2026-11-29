export const sectionIds = {
  home: 'home',
  work: 'work',
  about: 'about',
  projects: 'projects',
  documentation: 'documentation',
  contact: 'social',
} as const

export function sectionHref(route: keyof typeof sectionIds) {
  return `#${sectionIds[route]}`
}

export const resumeHref = '#/resume'
