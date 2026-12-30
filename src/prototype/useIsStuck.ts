import { type RefObject, useEffect, useState } from 'react'

export function useIsStuck(stickyRef: RefObject<HTMLElement | null>) {
  const [isStuck, setIsStuck] = useState(false)

  useEffect(() => {
    const read = () => {
      const sticky = stickyRef.current
      if (sticky) setIsStuck(sticky.getBoundingClientRect().top <= 0)
    }
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [stickyRef])

  return isStuck
}
