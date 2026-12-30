import { Dialog } from '@base-ui/react/dialog'
import type { RefObject } from 'react'
import { Link } from 'react-router'
import FaceMark from './FaceMark.tsx'
import MenuBody, { type MenuBodyProps } from './MenuBody.tsx'
import MenuIcon from './MenuIcon.tsx'
import styles from './prototype.module.css'

type TopMenuProps = MenuBodyProps & {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  containerRef: RefObject<HTMLElement | null>
  homePath: string
  barTopPx: number
}

export default function TopMenu({
  isOpen,
  onOpenChange,
  containerRef,
  homePath,
  barTopPx,
  ...body
}: TopMenuProps) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Trigger className={styles.menuButton} aria-label="Menu">
        <MenuIcon />
      </Dialog.Trigger>
      <Dialog.Portal container={containerRef}>
        <Dialog.Backdrop className={styles.menuBackdrop} />
        <Dialog.Popup className={styles.menuPopup} aria-label="Menu">
          {/* The bar sits where the header is, so the close button lands under the same thumb */}
          <div className={styles.menuBar} style={{ marginTop: barTopPx }}>
            <Link to={homePath} aria-label="Rohan Drummond" onClick={body.onNavigate}>
              <FaceMark canLean={false} />
            </Link>
            <Dialog.Close className={styles.menuButton} aria-label="Close menu">
              <MenuIcon />
            </Dialog.Close>
          </div>
          <MenuBody {...body} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
