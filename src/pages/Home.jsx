import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HeroCanvas from '../components/three/HeroCanvas'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Work from '../components/sections/Work'
import Awards from '../components/sections/Awards'
import Contact from '../components/sections/Contact'

export default function Home() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash === '#contact') {
      const el = document.getElementById('contact')
      if (el) window.scrollTo({ top: el.offsetTop, behavior: 'smooth' })
    }
  }, [location])

  return (
    <>
      <HeroCanvas />
      <div className="relative">
        <Hero />
        <div className="relative z-10">
          <About />
        </div>
        <Work />
        <Awards />
        <Contact />
      </div>
    </>
  )
}
