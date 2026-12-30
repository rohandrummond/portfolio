import { NavLink } from 'react-router'
import ContactLinks from './ContactLinks.tsx'
import styles from './prototype.module.css'

export type MenuBodyProps = {
  links: readonly { label: string; to: string }[]
  onNavigate: () => void
}

export default function MenuBody({ links, onNavigate }: MenuBodyProps) {
  return (
    <div className={styles.menuBody}>
      <nav className={styles.menuNav} aria-label="Pages">
        <ul>
          {links.map((link) => (
            <li key={link.to} className={styles.rise}>
              <NavLink to={link.to} end onClick={onNavigate}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className={`${styles.menuContacts} ${styles.rise}`}>
        <ContactLinks />
      </div>
    </div>
  )
}
