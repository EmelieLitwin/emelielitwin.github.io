import { lazy, Suspense } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import ScrollProgress from './components/ui/ScrollProgress'
import Announcer from './components/ui/Announcer'
import HudBackground from './themes/light/HudBackground'
import NeonLights from './themes/dark/NeonLights'
import HiddenThemeEffects from './themes/hidden/HiddenThemeEffects'
import { useTheme } from './hooks/useTheme'
import { useThemeUnlock } from './hooks/useThemeUnlock'
import { TranslationProvider } from './contexts/TranslationContext'

const About = lazy(() => import('./components/sections/About'))
const Projects = lazy(() => import('./components/sections/Projects'))
const Skills = lazy(() => import('./components/sections/Skills'))
const Education = lazy(() => import('./components/sections/Education'))
const Contact = lazy(() => import('./components/sections/Contact'))

function App() {
  const { theme, hidden } = useTheme()
  useThemeUnlock()

  return (
    <TranslationProvider>
      <Announcer />
      {theme === 'light' && <HudBackground />}
      {theme === 'dark' && <NeonLights />}
      {hidden && <HiddenThemeEffects key={theme} parts={hidden} />}
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <Projects />
          <Skills />
          <Education />
          <About />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </TranslationProvider>
  )
}

export default App
