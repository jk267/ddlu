import { useLenis } from 'lenis/react'
import { AnimatePresence, motion } from 'motion/react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { CursorProvider } from './components/Cursor'
import { Footer } from './components/Footer'
import { Grain } from './components/Grain'
import { Header } from './components/Header'
import { PreloaderProvider } from './components/Preloader'
import { SmoothScroll } from './components/SmoothScroll'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Project } from './pages/Project'

if (typeof history !== 'undefined') history.scrollRestoration = 'manual'

function AnimatedRoutes() {
  const location = useLocation()
  const lenis = useLenis()

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }

  return (
    <AnimatePresence mode="wait" onExitComplete={toTop}>
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </motion.main>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SmoothScroll>
        <CursorProvider>
          <PreloaderProvider>
            <Header />
            <AnimatedRoutes />
            <Grain />
          </PreloaderProvider>
        </CursorProvider>
      </SmoothScroll>
    </BrowserRouter>
  )
}
