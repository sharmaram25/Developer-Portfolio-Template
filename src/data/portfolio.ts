import type { PortfolioData } from '../types/portfolio'

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  YOUR PORTFOLIO CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *  This is the only file you need to edit to make the template your own.
 *  Everything below is sample data — replace it with yours.
 *
 *  • Lists (socials, stats, skills, experience, projects…) can have any length.
 *    Layouts, filters and "Show more" buttons adapt automatically.
 *  • Set `enabled: false` on a section to hide it and its navigation link.
 *    Sections with no items are hidden automatically too.
 *  • Brand colours live in `tailwind.config.js` (primary / secondary / accent).
 *  • The page title, description and social-share tags in `index.html` are
 *    filled in from `meta` at build time.
 * ─────────────────────────────────────────────────────────────────────────────
 */
const portfolio: PortfolioData = {
  meta: {
    title: 'Ram Sharma — Full Stack Developer',
    description:
      'Portfolio of Ram Sharma, a full stack developer crafting fast, accessible and beautifully designed web products.',
    url: 'https://example.com',
    themeColor: '#020617',
    language: 'en',
  },

  personal: {
    name: 'Ram Sharma',
    role: 'Full Stack Developer',
    email: 'ram.sharma@example.com',
    phone: '+1 (555) 010-2034',
    location: 'Lisbon, Portugal',
    resumeUrl: '/resume.pdf',
    // Optional green badge above your name in the hero:
    // availability: { open: true, label: 'Available for new projects' },
  },

  socials: [
    { platform: 'github', url: 'https://github.com/yourusername' },
    { platform: 'linkedin', url: 'https://linkedin.com/in/yourusername' },
    { platform: 'twitter', url: 'https://twitter.com/yourusername' },
    { platform: 'dribbble', url: 'https://dribbble.com/yourusername' },
  ],

  navigation: {
    cta: { label: "Let's talk", href: '#contact' },
  },

  hero: {
    greeting: "Hello, I'm",
    titlePrefix: 'Full Stack Developer &',
    rotatingTitles: ['Creative Technologist', 'UI Engineer', 'Open-Source Contributor'],
    description:
      'I craft digital experiences that blend beautiful design with powerful functionality — from pixel-perfect interfaces to resilient, scalable back ends.',
    primaryCta: { label: 'View my work', href: '#projects' },
    secondaryCta: { label: 'Get in touch', href: '#contact' },
  },

  about: {
    navLabel: 'About',
    eyebrow: 'About',
    title: 'About',
    highlight: 'Me',
    description:
      "I'm a developer who loves turning complex problems into simple, delightful products. Seven years in, I still get a kick out of shipping something people enjoy using.",
    storyTitle: 'My journey',
    story: [
      'My journey into software started with modding games as a teenager and grew into a career building products for startups and global teams alike. I care about the details: the 100ms that make an interface feel instant, and the API design that makes a codebase a joy to work in.',
      "When I'm not coding, you'll find me contributing to open source, mentoring junior developers, or chasing the perfect espresso. I'm always eager to learn and to share what I know.",
    ],
    stats: [
      { value: '7+', label: 'Years of experience' },
      { value: '40+', label: 'Projects shipped' },
      { value: '15k', label: 'GitHub stars earned' },
      { value: '12', label: 'Happy clients' },
    ],
    values: [
      {
        icon: 'code',
        title: 'Clean code',
        description: 'Readable, tested and maintainable code that stands the test of time.',
      },
      {
        icon: 'palette',
        title: 'Design focus',
        description: 'Intuitive, accessible interfaces that people genuinely enjoy using.',
      },
      {
        icon: 'rocket',
        title: 'Performance',
        description: 'Fast by default — optimised for real devices and real networks.',
      },
      {
        icon: 'users',
        title: 'Collaboration',
        description: 'Clear communication and close partnership with design and product.',
      },
    ],
    skillsTitle: 'Skills &',
    skillsHighlight: 'Technologies',
    skills: [
      {
        category: 'Frontend',
        icon: 'layout',
        items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Three.js', 'Framer Motion'],
      },
      {
        category: 'Backend',
        icon: 'server',
        items: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'GraphQL', 'REST APIs'],
      },
      {
        category: 'Tools & Cloud',
        icon: 'cloud',
        items: ['Docker', 'AWS', 'Vercel', 'Git', 'Figma', 'CI/CD'],
      },
      {
        category: 'Soft Skills',
        icon: 'sparkles',
        items: ['Problem Solving', 'Team Leadership', 'UI/UX Design', 'Mentoring'],
      },
    ],
  },

  experience: {
    navLabel: 'Experience',
    eyebrow: 'Career',
    title: 'Work',
    highlight: 'Experience',
    description: 'A timeline of the teams I have worked with and the impact we made together.',
    initiallyVisible: 4,
    items: [
      {
        role: 'Senior Frontend Engineer',
        company: 'Lumen Analytics',
        companyUrl: 'https://example.com',
        location: 'Remote',
        type: 'Full-time',
        start: '2023-03',
        summary:
          'Leading the frontend platform for a real-time analytics product used by 2,000+ companies.',
        highlights: [
          'Rebuilt the dashboard rendering engine, cutting load time by 63%.',
          'Introduced a design system adopted by 6 product teams.',
          'Mentor to four engineers, two of whom were promoted.',
        ],
        technologies: ['React', 'TypeScript', 'D3.js', 'GraphQL', 'Storybook'],
      },
      {
        role: 'Full Stack Developer',
        company: 'Brightwave Studio',
        location: 'Lisbon, Portugal',
        type: 'Full-time',
        start: '2020-09',
        end: '2023-02',
        summary: 'Built web products end-to-end for clients in fintech, retail and media.',
        highlights: [
          'Shipped 14 client projects from discovery to launch.',
          'Designed a multi-tenant e-commerce API handling 1M+ orders a year.',
          'Set up CI/CD and preview deployments, halving release time.',
        ],
        technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS', 'Stripe'],
      },
      {
        role: 'Frontend Developer',
        company: 'Nimbus Labs',
        location: 'Berlin, Germany',
        type: 'Full-time',
        start: '2019-01',
        end: '2020-08',
        summary: 'Developed the customer-facing web app for an IoT device-management platform.',
        highlights: [
          'Migrated a legacy jQuery app to React with zero downtime.',
          'Raised Lighthouse accessibility score from 62 to 98.',
        ],
        technologies: ['React', 'Redux', 'Sass', 'Jest'],
      },
      {
        role: 'Freelance Web Developer',
        company: 'Self-employed',
        location: 'Remote',
        type: 'Freelance',
        start: '2017-06',
        end: '2018-12',
        summary: 'Designed and built websites and online stores for small businesses.',
        highlights: ['Delivered 20+ sites for local businesses and creatives.'],
        technologies: ['WordPress', 'JavaScript', 'PHP', 'Figma'],
      },
      {
        role: 'Software Engineering Intern',
        company: 'Orbit Systems',
        location: 'Porto, Portugal',
        type: 'Internship',
        start: '2016-07',
        end: '2017-05',
        summary: 'Worked on internal tooling and automated testing for a logistics platform.',
        technologies: ['Python', 'Django', 'Selenium'],
      },
    ],
  },

  projects: {
    navLabel: 'Projects',
    eyebrow: 'Portfolio',
    title: 'Featured',
    highlight: 'Projects',
    description:
      'A selection of projects that showcase my skills and my passion for building innovative digital products.',
    initiallyVisible: 6,
    items: [
      {
        title: 'Lumen Commerce',
        description: 'A modern e-commerce platform with a delightful checkout experience.',
        longDescription:
          'A headless e-commerce platform with user accounts, Stripe payments, an admin dashboard and real-time inventory. Lighthouse 98+ on every page and a checkout flow that converts 22% better than the previous one.',
        image:
          'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=750&fit=crop&auto=format&q=75',
        technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
        category: 'Full Stack',
        year: 2025,
        githubUrl: 'https://github.com/yourusername/lumen-commerce',
        liveUrl: 'https://example.com',
        featured: true,
      },
      {
        title: 'Insight AI Dashboard',
        description: 'Analytics dashboard with AI-generated insights and live charts.',
        longDescription:
          'A real-time analytics dashboard that uses machine learning to surface anomalies and trends in plain language. Streams millions of events per day into interactive D3 visualisations.',
        image:
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=750&fit=crop&auto=format&q=75',
        technologies: ['React', 'Python', 'FastAPI', 'D3.js', 'TensorFlow'],
        category: 'AI / ML',
        year: 2024,
        githubUrl: 'https://github.com/yourusername/insight-ai',
        liveUrl: 'https://example.com',
        featured: true,
      },
      {
        title: 'Pulse Social',
        description: 'Real-time social app with messaging, stories and media sharing.',
        image:
          'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=800&h=500&fit=crop&auto=format&q=75',
        technologies: ['React', 'Express', 'Socket.io', 'Redis', 'AWS S3'],
        category: 'Full Stack',
        year: 2024,
        githubUrl: 'https://github.com/yourusername/pulse-social',
        liveUrl: 'https://example.com',
      },
      {
        title: 'Orbit 3D Showcase',
        description: 'An immersive WebGL product showcase with scroll-driven animation.',
        image:
          'https://images.unsplash.com/photo-1618477371303-b2a56f422d9e?w=800&h=500&fit=crop&auto=format&q=75',
        technologies: ['React', 'Three.js', 'GSAP', 'Blender'],
        category: 'Frontend',
        year: 2024,
        liveUrl: 'https://example.com',
      },
      {
        title: 'Ledger Finance',
        description: 'A cross-platform budgeting app with bank sync and smart categories.',
        image:
          'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=500&fit=crop&auto=format&q=75',
        technologies: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
        category: 'Mobile',
        year: 2023,
        githubUrl: 'https://github.com/yourusername/ledger',
      },
      {
        title: 'Atlas Design System',
        description: 'An accessible component library with 60+ components and full docs.',
        technologies: ['React', 'TypeScript', 'Storybook', 'Radix UI'],
        category: 'Open Source',
        year: 2023,
        githubUrl: 'https://github.com/yourusername/atlas-ui',
        liveUrl: 'https://example.com',
      },
      {
        title: 'Metrics Pipeline',
        description: 'Event-ingestion service processing 50k events per second.',
        image:
          'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=500&fit=crop&auto=format&q=75',
        technologies: ['Go', 'Kafka', 'ClickHouse', 'Kubernetes'],
        category: 'Full Stack',
        year: 2022,
        githubUrl: 'https://github.com/yourusername/metrics-pipeline',
      },
      {
        title: 'devnotes CLI',
        description: 'A tiny CLI for capturing and searching developer notes from your terminal.',
        technologies: ['Rust', 'SQLite', 'Clap'],
        category: 'Open Source',
        year: 2022,
        githubUrl: 'https://github.com/yourusername/devnotes',
      },
      {
        title: 'Studio Landing Page',
        description: 'Award-nominated landing page for a creative agency.',
        image:
          'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop&auto=format&q=75',
        technologies: ['Astro', 'Tailwind CSS', 'Framer Motion'],
        category: 'Frontend',
        year: 2021,
        liveUrl: 'https://example.com',
      },
    ],
  },

  contact: {
    navLabel: 'Contact',
    eyebrow: 'Contact',
    title: 'Get In',
    highlight: 'Touch',
    description:
      "Have a project in mind or just want to chat? I'd love to hear from you. Let's create something great together.",
    infoTitle: "Let's connect",
    infoDescription:
      "I'm always interested in new opportunities and collaborations. Whether you have a project in mind or just want to say hello, my inbox is open.",
    formTitle: 'Send a message',
    // formEndpoint: 'https://formspree.io/f/your-form-id',
    successTitle: 'Message sent!',
    successMessage: "Thanks for reaching out — I'll get back to you within a day or two.",
    socialTitle: 'Find me online',
  },

  footer: {
    tagline: "Creating digital experiences that inspire. Let's build something great together.",
    note: 'Designed & built with care.',
  },

  theme: {
    sceneColors: ['#38bdf8', '#a855f7', '#e879f9', '#22d3ee', '#fb923c'],
  },
}

export default portfolio
