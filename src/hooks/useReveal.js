import { useEffect } from 'react'

// Fades in every [data-reveal] element on the page the first time it scrolls into view.
// Marks with a data attribute (not a class) so React re-renders never undo it.
export default function useReveal(key) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not([data-in])')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.dataset.in = ''
          io.unobserve(e.target)
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [key])
}
