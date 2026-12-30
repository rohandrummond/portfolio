import Icon from './Icon.tsx'
import { projects } from './projects.ts'
import styles from './prototype.module.css'

export default function Projects() {
  return (
    <ul className={styles.projects}>
      {projects.map((project) => (
        <li key={project.name}>
          <div className={styles.shot}>Picture to come</div>
          <h3>
            <a href={project.href}>
              {project.name}
              <Icon name="arrowUpRight" />
              <span className={styles.visuallyHidden}> on GitHub</span>
            </a>
          </h3>
          <ul className={styles.stack} aria-label="Built with">
            {project.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          <p className={styles.blurb}>{project.blurb}</p>
        </li>
      ))}
    </ul>
  )
}
