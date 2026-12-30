import styles from './prototype.module.css'

// Three bars drawn to match Phosphor's list icon, so they can turn into a cross
export default function MenuIcon() {
  return (
    <svg
      className={`${styles.icon} ${styles.menuIcon}`}
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M40,56H216a8,8,0,0,1,0,16H40a8,8,0,0,1,0-16Z" />
      <path d="M40,120H216a8,8,0,0,1,0,16H40a8,8,0,0,1,0-16Z" />
      <path d="M40,184H216a8,8,0,0,1,0,16H40a8,8,0,0,1,0-16Z" />
    </svg>
  )
}
