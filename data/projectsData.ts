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
]

export default projectsData
