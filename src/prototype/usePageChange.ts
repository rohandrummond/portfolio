import { type RefObject, useEffectEvent, useLayoutEffect, useRef } from 'react'
import { useNavigationType } from 'react-router'

const fadeMs = 300

export function usePageChange(page: string, fadingRefs: RefObject<HTMLElement | null>[]) {
  const lastPage = useRef(page)
  const navigationType = useNavigationType()

  const startFromTop = useEffectEvent(() => {
    // Back and forward keep the browser's scroll place, and phones already animate a swipe back
    if (navigationType === 'POP') return
    window.scrollTo(0, 0)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const fades = fadingRefs.map((fadingRef) =>
      fadingRef.current?.animate({ opacity: [0, 1] }, { duration: fadeMs, easing: 'ease-out' }),
    )
    return () => fades.forEach((fade) => fade?.cancel())
  })

  useLayoutEffect(() => {
    if (lastPage.current === page) return
    lastPage.current = page
    return startFromTop()
  }, [page])
}
