import { Component, lazy, Suspense, useEffect, type ReactNode } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Header } from './components/layout/Header'
const Geography = lazy(() => import('./features/geography/Geography'))
import { ap } from './routes/paths'
import { NotFound } from './components/common/NotFound'
import { Spotlight } from './components/search/Spotlight'
import { useSearch } from './store'
const ConstituencyPage = lazy(() => import('./pages/ConstituencyPage'))
const RepresentativePage = lazy(() => import('./pages/RepresentativePage'))
const RepresentativesPage = lazy(() => import('./pages/RepresentativesPage'))
const ComparePage = lazy(() => import('./pages/ComparePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
class LoadBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <div className="text-center py-24">
        <h2 className="mb-5">Data unavailable</h2>
        <button className="primary" onClick={() => location.reload()}>
          Try again
        </button>
      </div>
    ) : (
      this.props.children
    )
  }
}
export default function App() {
  const open = useSearch((s) => s.open)
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <Header />
      <LoadBoundary>
        <Suspense fallback={<div className="skeleton" aria-label="Loading" role="status" />}>
          <Routes>
            {['/', ap, ap + '/districts/:districtId'].map((path) => (
              <Route key={path} path={path} element={<Geography />} />
            ))}
            <Route path="/constituencies/:seatId" element={<ConstituencyPage />} />
            <Route
              path="/representatives/:representativeId"
              element={<RepresentativePage key={pathname} />}
            />
            <Route path="/representatives" element={<RepresentativesPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        {open && (
          <Suspense>
            <Spotlight />
          </Suspense>
        )}
      </LoadBoundary>
    </>
  )
}
