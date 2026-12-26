import { CTA, Footer, Header } from './components/shared'
import { Home } from './pages/Home'
import { Catalogue } from './pages/Catalogue'
import { Contact } from './pages/Contact'
import { Gallery } from './pages/Gallery'
import { About, Reviews, Services } from './pages/Information'
import type { Route } from './data/pages'

const views = {
  '/': Home,
  '/about/': About,
  '/products/': Catalogue,
  '/gallery/': Gallery,
  '/services/': Services,
  '/contact/': Contact,
  '/reviews/': Reviews,
}
export function App({ route }: { route: Route }) {
  const View = views[route]
  return (
    <>
      <Header route={route} />
      <main id="content" tabIndex={-1}>
        {View ? (
          <View />
        ) : (
          <section className="section wrap">
            <h1>Page unavailable</h1>
            <a href="/" className="text-link">
              Return home
            </a>
          </section>
        )}
        {route !== '/contact/' && <CTA />}
      </main>
      <Footer />
    </>
  )
}
