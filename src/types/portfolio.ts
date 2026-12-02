/**
 * Type definitions for everything you can configure in `src/data/portfolio.ts`.
 * You normally don't need to touch this file — your editor will use these
 * types to autocomplete and validate your data.
 */

/** Icons available for values, skills and stats. Mapped to Lucide icons in `src/lib/icons.ts`. */
export type IconName =
  | 'code'
  | 'palette'
  | 'rocket'
  | 'users'
  | 'server'
  | 'cloud'
  | 'database'
  | 'brain'
  | 'smartphone'
  | 'layout'
  | 'wrench'
  | 'sparkles'
  | 'layers'
  | 'terminal'
  | 'pen-tool'
  | 'shield'
  | 'zap'
  | 'heart'
  | 'globe'
  | 'graduation-cap'
  | 'briefcase'
  | 'cpu'
  | 'git-branch'
  | 'chart'
  | 'lightbulb'
  | 'target'
  | 'coffee'
  | 'camera'
  | 'music'
  | 'book'

/** Social platforms with a matching icon. Use `website` for anything else. */
export type SocialPlatform =
  | 'github'
  | 'gitlab'
  | 'linkedin'
  | 'twitter'
  | 'x'
  | 'dribbble'
  | 'figma'
  | 'youtube'
  | 'instagram'
  | 'codepen'
  | 'twitch'
  | 'facebook'
  | 'medium'
  | 'devto'
  | 'blog'
  | 'website'
  | 'email'

export interface Link {
  label: string
  href: string
}

export interface SiteMeta {
  /** Browser tab title and default social-share title. */
  title: string
  /** Used for SEO and social-share previews. Keep it under ~160 characters. */
  description: string
  /** The public URL of your site, e.g. https://yourname.dev */
  url: string
  /** Absolute URL to a 1200×630 image used when your link is shared. Optional. */
  ogImage?: string
  /** Colour of the browser UI on mobile. */
  themeColor: string
  /** BCP-47 language tag, also used to format dates (e.g. 'en', 'en-GB', 'de'). */
  language: string
}

export interface Personal {
  /** Your full name. The first word is shown in solid colour in the logo, the rest in the gradient. */
  name: string
  /** Optional shorter name for the logo in the navigation and footer (defaults to `name`). */
  shortName?: string
  /** Short role shown under your name, e.g. "Full Stack Developer". */
  role: string
  email: string
  phone?: string
  location: string
  /** Path or URL to your CV. Put the file in `/public` and use e.g. '/resume.pdf'. Remove to hide the button. */
  resumeUrl?: string
  /** Shows a green "available" badge in the hero. Remove to hide it. */
  availability?: {
    open: boolean
    label: string
  }
}

export interface SocialLink {
  platform: SocialPlatform
  url: string
  /** Override the accessible label (defaults to the platform name). */
  label?: string
}

/** Copy shared by every section heading. */
export interface SectionCopy {
  /** Set to `false` to hide the section and its navigation link. */
  enabled?: boolean
  /** Text used in the navigation bar. */
  navLabel: string
  /** Small label above the heading. */
  eyebrow?: string
  /** Heading text shown in solid colour. */
  title: string
  /** Heading text shown in the brand gradient, after `title`. */
  highlight?: string
  description?: string
}

export interface Hero {
  greeting: string
  /** Static part of the headline under your name, e.g. "Full Stack Developer &". */
  titlePrefix?: string
  /** One or more phrases. With more than one, they rotate automatically. */
  rotatingTitles: string[]
  description: string
  primaryCta: Link
  secondaryCta: Link
}

export interface ValueItem {
  icon: IconName
  title: string
  description: string
}

export interface Stat {
  value: string
  label: string
}

export interface SkillGroup {
  category: string
  icon: IconName
  items: string[]
}

export interface About extends SectionCopy {
  storyTitle: string
  /** Each string becomes a paragraph. */
  story: string[]
  /** Highlighted numbers. Any count works — 0 hides the row. */
  stats: Stat[]
  /** Cards next to your story. Any count works — 0 hides them. */
  values: ValueItem[]
  skillsTitle: string
  skillsHighlight?: string
  /** Any number of groups and items — the grid adapts. */
  skills: SkillGroup[]
}

export interface ExperienceItem {
  role: string
  company: string
  companyUrl?: string
  location?: string
  /** e.g. "Full-time", "Contract", "Freelance". */
  type?: string
  /** Start month in `YYYY-MM` format. */
  start: string
  /** End month in `YYYY-MM` format. Leave out for a current role. */
  end?: string
  summary?: string
  highlights?: string[]
  technologies?: string[]
}

export interface Experience extends SectionCopy {
  /** Roles are sorted newest first automatically. Add as many as you like. */
  items: ExperienceItem[]
  /** How many roles to show before the "Show more" button. */
  initiallyVisible: number
}

export interface Project {
  title: string
  /** Short summary shown on regular cards. */
  description: string
  /** Longer text shown on featured cards. Falls back to `description`. */
  longDescription?: string
  /**
   * Cover image (URL or a path in `/public`, e.g. '/projects/app.png').
   * Leave out to get a generated cover in your brand colours.
   */
  image?: string
  technologies: string[]
  /** Filters are generated automatically from the categories you use. */
  category: string
  year: string | number
  githubUrl?: string
  liveUrl?: string
  /** Featured projects are shown first, in a larger card. */
  featured?: boolean
}

export interface Projects extends SectionCopy {
  /** Add as many as you like — filters and "Show more" handle the rest. */
  items: Project[]
  /** Cards shown before (and added by each click of) "Show more". */
  initiallyVisible: number
}

export interface Contact extends SectionCopy {
  infoTitle: string
  infoDescription: string
  formTitle: string
  /**
   * Optional form backend (e.g. a Formspree endpoint: https://formspree.io/f/xxxxxx).
   * Without it, the form opens the visitor's email app with the message pre-filled.
   */
  formEndpoint?: string
  successTitle: string
  successMessage: string
  socialTitle: string
}

export interface Footer {
  tagline: string
  /** Small line after the copyright. */
  note: string
}

export interface Navigation {
  /** Button on the right of the navigation bar. Remove to hide it. */
  cta?: Link
}

export interface Theme {
  /** Colours of the floating 3D shapes in the hero (cycled if fewer than 5). */
  sceneColors: string[]
}

export interface PortfolioData {
  meta: SiteMeta
  personal: Personal
  socials: SocialLink[]
  navigation: Navigation
  hero: Hero
  about: About
  experience: Experience
  projects: Projects
  contact: Contact
  footer: Footer
  theme: Theme
}
