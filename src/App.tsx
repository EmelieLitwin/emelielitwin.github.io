import { lazy, Suspense } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import ScrollProgress from './components/ui/ScrollProgress'
import HudBackground from './components/ui/HudBackground'
import { SECRET_THEMES, useSecretTheme } from './hooks/useSecretTheme'
import { TranslationProvider } from './contexts/TranslationContext'

const About = lazy(() => import('./components/sections/About'))
const Projects = lazy(() => import('./components/sections/Projects'))
const Skills = lazy(() => import('./components/sections/Skills'))
const Education = lazy(() => import('./components/sections/Education'))
const Contact = lazy(() => import('./components/sections/Contact'))
const SunsetTheme = lazy(SECRET_THEMES.sunset.load)
const ValentineTheme = lazy(SECRET_THEMES.valentine.load)
const BobaTheme = lazy(SECRET_THEMES.boba.load)
const TrekTheme = lazy(SECRET_THEMES.trek.load)

function App() {
  const { theme, justUnlocked } = useSecretTheme()

  return (
    <TranslationProvider>
      <HudBackground />
      <Suspense fallback={null}>
        {theme === 'sunset' && <SunsetTheme announce={justUnlocked} />}
        {theme === 'valentine' && <ValentineTheme announce={justUnlocked} />}
        {theme === 'boba' && <BobaTheme announce={justUnlocked} />}
        {theme === 'trek' && <TrekTheme announce={justUnlocked} />}
      </Suspense>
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
