import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Fade/slide-up when scrolled into view. A CSS transition toggled by IntersectionObserver
 * (see `.reveal` in index.css). Content stays visible without JS and for reduced-motion users.
 */
export default function Reveal({
  className = '',
  delay = 0,
  children,
}: {
  className?: string
  delay?: number
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible')
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
