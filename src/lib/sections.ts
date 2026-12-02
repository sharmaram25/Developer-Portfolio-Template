import portfolio from '../data/portfolio'

export interface SectionLink {
  id: string
  label: string
}

const { about, experience, projects, contact } = portfolio

/** Sections that are switched on and have content to show. */
export const sectionEnabled = {
  about: about.enabled !== false,
  experience: experience.enabled !== false && experience.items.length > 0,
  projects: projects.enabled !== false && projects.items.length > 0,
  contact: contact.enabled !== false,
}

/** Navigation links, in page order, generated from the enabled sections. */
export const sectionLinks: SectionLink[] = [
  { id: 'home', label: 'Home' },
  ...(sectionEnabled.about ? [{ id: 'about', label: about.navLabel }] : []),
  ...(sectionEnabled.experience ? [{ id: 'experience', label: experience.navLabel }] : []),
  ...(sectionEnabled.projects ? [{ id: 'projects', label: projects.navLabel }] : []),
  ...(sectionEnabled.contact ? [{ id: 'contact', label: contact.navLabel }] : []),
]
