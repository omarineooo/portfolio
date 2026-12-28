import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { initSmoothScroll } from './lib/scroll'
import PageMask from './components/PageMask'
import Header from './components/Header'
import Preloader from './components/Preloader'
import Snow from './components/Snow'
import SeasonalSound from './components/SeasonalSound'
import SeasonalCursor from './components/SeasonalCursor'
import SideBadge from './components/SideBadge'
import Home from './pages/Home'

// the two inner routes are split out: a visitor who only reads the home page
// never downloads them, and a project link loads its own chunk alongside
const WorkIndex = lazy(() => import('./pages/WorkIndex'))
const Project = lazy(() => import('./pages/Project'))

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    initSmoothScroll()
  }, [])

  return (
    <PageMask>
      <Preloader onDone={() => setReady(true)} />
      <Snow />
      <SeasonalSound />
      <SeasonalCursor />
      <Header />
      <SideBadge />
      <main className={ready ? '' : 'pointer-events-none'}>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<WorkIndex />} />
            <Route path="/work/:slug" element={<Project />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
    </PageMask>
  )
}
