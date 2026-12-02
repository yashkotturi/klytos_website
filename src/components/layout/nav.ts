export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects', mega: true },
  { label: 'Partner with us', to: '/partner-with-us' },
  { label: 'Contact', to: '/contact' },
] as const

/** Pages whose first section is a full-bleed dark hero, so the nav starts transparent. */
export const hasOverlayHero = (pathname: string) =>
  pathname === '/' || /^\/projects\/(current|completed|upcoming)\/[^/]+\/?$/.test(pathname)

export const isProjectPage = (pathname: string) =>
  /^\/projects\/(current|completed|upcoming)\/[^/]+\/?$/.test(pathname)
