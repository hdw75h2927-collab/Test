import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar } from './sections/Navbar'
import { Hero } from './sections/Hero'
import { Services } from './sections/Services'
import { About } from './sections/About'
import { Doctors } from './sections/Doctors'
import { Testimonials } from './sections/Testimonials'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { Toaster } from '@/components/ui/sonner'
import './App.css'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-16 h-16 border-4 border-teal-200 border-t-teal-600 rounded-full animate-spin"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="min-h-screen bg-white">
          <Navbar />
          <main>
            <Hero />
            <Services />
            <About />
            <Doctors />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
          <Toaster position="top-right" richColors />
        </div>
      )}
    </>
  )
}

export default App
