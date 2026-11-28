export const sectionIds = {
  home: 'home',
  work: 'docs',
  about: 'about',
  toolkit: 'toolkit',
  writing: 'writing',
  contact: 'social',
} as const

export function sectionHref(route: keyof typeof sectionIds) {
  return `#${sectionIds[route]}`
}
