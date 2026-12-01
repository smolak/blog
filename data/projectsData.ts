interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'Buzzdrop',
    description: `One-time, self-destructing file and text sharing with client-side encryption.
    Files are encrypted in the browser before upload and each link opens exactly once.
    Open source (AGPL-3.0), self-hostable, with a CLI for the terminal.`,
    imgSrc: '/static/images/buzzdrop.png',
    href: 'https://buzzdrop.io',
  },
  {
    title: 'stash-it',
    description: `A key-value storage library for TypeScript with a simple API, swappable adapters
    (memory, SQLite, Redis and more) and plugins that hook into every operation, like
    prefixing keys or adding TTL.`,
    imgSrc: '/static/images/stash-it.png',
    href: '/blog/introducing-stash-it',
  },
]

export default projectsData
