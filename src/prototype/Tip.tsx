import { Tooltip } from '@base-ui/react/tooltip'
import type { ReactElement, ReactNode } from 'react'
import styles from './prototype.module.css'

type TipProps = {
  label: string
  side: 'top' | 'bottom'
  trigger: ReactElement
  children: ReactNode
}

export default function Tip({ label, side, trigger, children }: TipProps) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={trigger}>{children}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner className={styles.tooltipPlace} side={side} sideOffset={4}>
          <Tooltip.Popup className={styles.tooltip}>{label}</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}
