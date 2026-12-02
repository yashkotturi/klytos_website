import { ViteReactSSG } from 'vite-react-ssg'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/inter'
import './styles/index.css'
import { routes } from './routes'

export const createRoot = ViteReactSSG({
  routes,
  basename: import.meta.env.BASE_URL,
  future: {
    v7_normalizeFormMethod: true,
    v7_fetcherPersist: true,
    v7_relativeSplatPath: true,
    v7_skipActionErrorRevalidation: true,
  },
})
