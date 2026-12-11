import { useEffect } from 'react'

const RADIUS = 110 // px: how far from the cursor an item starts to light up

// Proximity highlight for key points (skills, education, how I work).
// Every [data-pop] element gets a CSS variable --near from 0 (far) to 1 (under the cursor);
// globals.css turns that into the orange tint, scale and underline.
// Touch screens have no cursor, so there the "cursor" is a line across the middle of the
// screen and items light up as they scroll past it.
export default function usePop() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let x = -1e4
    let y = -1e4
    let raf = 0

    const run = () => {
      raf = 0
      const h = window.innerHeight
      const py = fine ? y : h * 0.45
      document.querySelectorAll('[data-pop]').forEach((el) => {
        const r = el.getBoundingClientRect()
        let near = 0
        if (r.bottom > -RADIUS && r.top < h + RADIUS) {
          const dx = fine ? Math.max(r.left - x, 0, x - r.right) : 0
          const dy = Math.max(r.top - py, 0, py - r.bottom)
          near = Math.max(0, 1 - Math.hypot(dx, dy) / (fine ? RADIUS : RADIUS * 0.7))
        }
        const v = near > 0.01 ? near.toFixed(2) : ''
        if (el.style.getPropertyValue('--near') === v) return
        if (v) el.style.setProperty('--near', v)
        else el.style.removeProperty('--near')
      })
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(run)
    }
    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      queue()
    }
    const onLeave = () => {
      x = -1e4
      y = -1e4
      queue()
    }

    if (fine) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('mouseleave', onLeave)
    }
    // the page moves under a still cursor while scrolling
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    queue()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])
}
