import type { IconName } from './Icon.tsx'

type ContactLink = { icon: IconName; label: string; href: string }

export const contacts: ContactLink[] = [
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/drummondr/' },
  { icon: 'github', label: 'GitHub', href: 'https://github.com/rohandrummond' },
  { icon: 'envelope', label: 'Email', href: 'mailto:hi@rohandrummond.co.nz' },
]
