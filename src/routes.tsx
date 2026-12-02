import type { RouteRecord } from 'vite-react-ssg'
import Layout from '@/components/layout/Layout'
import { projects } from '@/data/projects'
import NotFoundPage from '@/pages/NotFoundPage'

/** Wraps a default-exported page so react-router's `lazy` gets `{ Component }`. */
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({
  Component: (await load()).default,
})

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    entry: 'src/components/layout/Layout.tsx',
    children: [
      { index: true, lazy: page(() => import('@/pages/HomePage')) },
      { path: 'about', lazy: page(() => import('@/pages/AboutPage')) },
      { path: 'projects', lazy: page(() => import('@/pages/ProjectsPage')) },
      { path: 'projects/upcoming', lazy: page(() => import('@/pages/UpcomingPage')) },
      {
        // /projects/current and /projects/completed → the filtered listing
        path: 'projects/:status',
        lazy: page(() => import('@/pages/ProjectsPage')),
        getStaticPaths: () => ['projects/current', 'projects/completed'],
      },
      {
        path: 'projects/:status/:slug',
        lazy: page(() => import('@/pages/ProjectPage')),
        getStaticPaths: () => projects.map((p) => p.path.slice(1)),
      },
      { path: 'partner-with-us', lazy: page(() => import('@/pages/PartnerPage')) },
      { path: 'contact', lazy: page(() => import('@/pages/ContactPage')) },
      { path: 'privacy-policy', lazy: page(() => import('@/pages/PrivacyPage')) },
      // Pre-rendered as /404.html, which Vercel serves for unknown URLs.
      { path: '404', Component: NotFoundPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
