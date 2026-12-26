import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { pages, type Route } from './data/pages'
import './styles.css'

const route = (location.pathname.replace(/(?:index\.html)?\/?$/, '').replace(/\/$/, '') + '/') as Route
const root = document.getElementById('root')!
const view = <App route={route} />
if (root.hasChildNodes()) hydrateRoot(root, view)
else {
  document.title = pages[route]?.[1] ?? 'Page unavailable'
  createRoot(root).render(view)
}
