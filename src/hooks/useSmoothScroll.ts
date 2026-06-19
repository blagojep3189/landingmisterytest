import { useEffect } from 'react'
import { initLenis } from '../lib/scroll'

export function useSmoothScroll() {
  useEffect(() => {
    const cleanup = initLenis()
    return () => {
      if (cleanup) cleanup()
    }
  }, [])
}
