import { useCallback, useEffect, useRef, useState } from 'react'

const FINE_HOVER_QUERY = '(hover: hover) and (pointer: fine)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function getInteractionSupport() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return (
    window.matchMedia(FINE_HOVER_QUERY).matches &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  )
}

/**
 * Lightweight, zero-rerender pointer interaction hook.
 * Updates CSS custom properties directly on the target element via rAF
 * for fine-pointer, hover-capable devices when reduced motion is off.
 */
export default function usePointerInteraction({
  maxTilt = 0,
  maxParallax = 0,
} = {}) {
  const elementRef = useRef(null)
  const rafRef = useRef(0)
  const [canInteract, setCanInteract] = useState(getInteractionSupport)

  const resetStyles = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    const el = elementRef.current
    if (!el) return
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
    el.style.setProperty('--parallax-x', '0px')
    el.style.setProperty('--parallax-y', '0px')
    el.style.setProperty('--hover-active', '0')
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const hoverMedia = window.matchMedia(FINE_HOVER_QUERY)
    const motionMedia = window.matchMedia(REDUCED_MOTION_QUERY)

    const handleMediaChange = () => {
      const supported = hoverMedia.matches && !motionMedia.matches
      setCanInteract(supported)
      if (!supported) {
        resetStyles()
      }
    }

    hoverMedia.addEventListener('change', handleMediaChange)
    motionMedia.addEventListener('change', handleMediaChange)

    return () => {
      hoverMedia.removeEventListener('change', handleMediaChange)
      motionMedia.removeEventListener('change', handleMediaChange)
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [resetStyles])

  const onPointerMove = useCallback(
    (e) => {
      if (!canInteract || e.pointerType === 'touch') return
      const el = elementRef.current
      if (!el) return

      const clientX = e.clientX
      const clientY = e.clientY

      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current)
      }

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0
        const rect = el.getBoundingClientRect()
        if (!rect.width || !rect.height) return

        const rawX = clientX - rect.left
        const rawY = clientY - rect.top
        const nx = Math.min(1, Math.max(0, rawX / rect.width))
        const ny = Math.min(1, Math.max(0, rawY / rect.height))

        el.style.setProperty('--hover-active', '1')
        el.style.setProperty('--spot-x', `${(nx * 100).toFixed(1)}%`)
        el.style.setProperty('--spot-y', `${(ny * 100).toFixed(1)}%`)
        el.style.setProperty('--cursor-x', `${rawX.toFixed(1)}px`)
        el.style.setProperty('--cursor-y', `${rawY.toFixed(1)}px`)

        if (maxTilt > 0) {
          const tiltX = ((0.5 - ny) * maxTilt * 2).toFixed(2)
          const tiltY = ((nx - 0.5) * maxTilt * 2).toFixed(2)
          el.style.setProperty('--tilt-x', `${tiltX}deg`)
          el.style.setProperty('--tilt-y', `${tiltY}deg`)
        }

        if (maxParallax > 0) {
          const px = ((nx - 0.5) * maxParallax * -2).toFixed(2)
          const py = ((ny - 0.5) * maxParallax * -2).toFixed(2)
          el.style.setProperty('--parallax-x', `${px}px`)
          el.style.setProperty('--parallax-y', `${py}px`)
        }
      })
    },
    [canInteract, maxTilt, maxParallax]
  )

  const onPointerLeave = useCallback(() => {
    resetStyles()
  }, [resetStyles])

  return {
    ref: elementRef,
    canInteract,
    handlers: canInteract
      ? {
          onPointerMove,
          onPointerLeave,
          onPointerCancel: onPointerLeave,
        }
      : {},
  }
}
