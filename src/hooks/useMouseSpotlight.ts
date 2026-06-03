import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'

interface MousePosition {
  x: number
  y: number
}

interface UseMouseSpotlightOptions {
  relative?: boolean
}

interface UseMouseSpotlightReturn {
  mousePos: MousePosition
  containerRef: RefObject<HTMLDivElement | null>
}

export const useMouseSpotlight = (
  options: UseMouseSpotlightOptions = {}
): UseMouseSpotlightReturn => {
  const { relative = false } = options
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState<MousePosition>({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (relative && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePos({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        })
      } else {
        setMousePos({ x: event.clientX, y: event.clientY })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [relative])

  return { mousePos, containerRef }
}

export default useMouseSpotlight;
