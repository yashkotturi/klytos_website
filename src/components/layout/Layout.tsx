import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import { Head } from 'vite-react-ssg'
import Header from './Header'
import Footer from './Footer'
import WhatsAppFab from './WhatsAppFab'

/** Scroll to top on page change, or to #hash targets (e.g. /contact#enquire). */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Wait a frame so lazily-loaded route content is in the DOM.
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60)
      return () => window.clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function Layout() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <Head>
          <html lang="en-IN" />
        </Head>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-ink px-4 py-2 text-sm text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <ScrollManager />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          <Outlet />
        </main>
        <Footer />
        <WhatsAppFab />
        <Analytics />
      </LazyMotion>
    </MotionConfig>
  )
}
