import { useEffect, useState } from 'react'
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
import WorkIndex from './pages/WorkIndex'
import Project from './pages/Project'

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
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<WorkIndex />} />
          <Route path="/work/:slug" element={<Project />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </PageMask>
  )
}
