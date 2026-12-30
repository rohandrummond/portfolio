type Project = {
  name: string
  href: string
  blurb: string
  stack: string[]
}

export const projects: Project[] = [
  {
    name: 'Mithrandir',
    href: 'https://github.com/rohandrummond/mithrandir',
    blurb:
      'An API key and rate limiting service, built to learn .NET fundamentals, Redis and infrastructure tools like AWS, Docker and Terraform.',
    stack: ['.NET', 'Next.js', 'PostgreSQL', 'Redis'],
  },
  {
    name: 'Tip Tap Toe',
    href: 'https://github.com/rohandrummond/tiptaptoe',
    blurb:
      'A console app for practising code typing speed, and my first time working in a strongly typed language.',
    stack: ['.NET', 'Gemini'],
  },
  {
    name: 'TattGPT',
    href: 'https://github.com/rohandrummond/tattgpt',
    blurb:
      'A tattoo idea generator. A project for learning .NET web APIs, Angular and OpenAI models for text and image generation.',
    stack: ['.NET', 'Angular', 'PostgreSQL', 'OpenAI'],
  },
  {
    name: 'Arbie Abroad',
    href: 'https://github.com/rohandrummond/arbie-abroad',
    blurb:
      'My first self directed project, a small CMS for sharing travel memories with family and friends.',
    stack: ['React', 'Express', 'MongoDB'],
  },
]
