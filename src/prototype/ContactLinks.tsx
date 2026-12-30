import { contacts } from './contacts.ts'
import Icon from './Icon.tsx'
import styles from './prototype.module.css'
import Tip from './Tip.tsx'

export default function ContactLinks() {
  return (
    <ul className={styles.contactLinks}>
      {contacts.map((contact) => (
        <li key={contact.label}>
          <Tip
            label={contact.label}
            side="bottom"
            trigger={<a href={contact.href} aria-label={contact.label} />}
          >
            <Icon name={contact.icon} />
          </Tip>
        </li>
      ))}
    </ul>
  )
}
