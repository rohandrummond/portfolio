import { Tooltip } from '@base-ui/react/tooltip'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useParams } from 'react-router'
import './fonts.css'
import ContactLinks from './ContactLinks.tsx'
import { About } from './content.tsx'
import FaceMark from './FaceMark.tsx'
import Icon from './Icon.tsx'
import LiveFooter from './LiveFooter.tsx'
import PixelInk from './PixelInk.tsx'
import Projects from './Projects.tsx'
import styles from './prototype.module.css'
import Tip from './Tip.tsx'
import TopMenu from './TopMenu.tsx'
import { useIsStuck } from './useIsStuck.ts'
import { useLinkScramble } from './useLinkScramble.ts'
import { usePageChange } from './usePageChange.ts'
import { useTheme } from './useTheme.ts'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
] as const

type SectionId = (typeof sections)[number]['id']

export default function Prototype({ basePath }: { basePath: string }) {
  const { page } = useParams()
  const { theme, otherTheme, switchTheme } = useTheme()
  // The menu belongs to the page it was opened on, so going back or forward leaves it behind
  const { key: locationKey } = useLocation()
  const [menuOpenedAtKey, setMenuOpenedAtKey] = useState<string | null>(null)
  const [menuBarTopPx, setMenuBarTopPx] = useState(0)
  const siteRef = useRef<HTMLDivElement>(null)
  const wordmarkRef = useRef<HTMLHeadingElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const isHeaderStuck = useIsStuck(headerRef)
  const columnRef = useRef<HTMLElement>(null)
  const footerRef = useRef<HTMLElement>(null)
  useLinkScramble(frameRef)
  useEffect(() => {
    // Only the project names use this weight, so without this it would swap in during the fade
    void document.fonts.load("500 18px 'PP Neue Montreal'")
  }, [])
  const { id, label } = sections.find((section) => section.id === page) ?? sections[0]
  usePageChange(id, [columnRef, footerRef])
  const pathTo = (sectionId: SectionId) =>
    sectionId === sections[0].id ? basePath : `${basePath}/${sectionId}`
  const changeMenuOpen = (isOpen: boolean) => {
    if (isOpen) setMenuBarTopPx(wordmarkRef.current?.getBoundingClientRect().top ?? 0)
    setMenuOpenedAtKey(isOpen ? locationKey : null)
  }
  const bodies: Record<SectionId, ReactNode> = {
    about: <About />,
    projects: <Projects />,
  }

  return (
    <div ref={siteRef} className={styles.site} data-theme={theme}>
      <Tooltip.Provider delay={300}>
        <div ref={frameRef} className={styles.frame}>
          <header ref={headerRef} className={styles.masthead} data-stuck={isHeaderStuck}>
            <h1 ref={wordmarkRef} className={styles.wordmark}>
              <Link to={basePath} aria-label="Rohan Drummond">
                <FaceMark canLean={!isHeaderStuck} />
              </Link>
            </h1>
            <TopMenu
              isOpen={menuOpenedAtKey === locationKey}
              onOpenChange={changeMenuOpen}
              containerRef={siteRef}
              homePath={basePath}
              barTopPx={menuBarTopPx}
              links={sections.map((section) => ({ label: section.label, to: pathTo(section.id) }))}
              onNavigate={() => setMenuOpenedAtKey(null)}
            />
            <div className={styles.menu}>
              <nav className={styles.nav}>
                <ul>
                  {sections.map((section) => (
                    <li key={section.id}>
                      <NavLink to={pathTo(section.id)} end>
                        {section.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
              <ContactLinks />
            </div>
          </header>
          <main ref={columnRef} className={styles.column}>
            <h2 className={styles.visuallyHidden}>{label}</h2>
            {bodies[id]}
          </main>
          <footer ref={footerRef} className={styles.footer}>
            <LiveFooter />
            <Tip
              label={`Switch to ${otherTheme}`}
              side="top"
              trigger={
                <button
                  type="button"
                  className={styles.themeButton}
                  aria-label={`Switch to ${otherTheme} theme`}
                  onClick={switchTheme}
                />
              }
            >
              <Icon name="circleHalf" />
            </Tip>
          </footer>
        </div>
      </Tooltip.Provider>
      <PixelInk />
    </div>
  )
}
