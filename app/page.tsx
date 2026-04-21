'use client'

import { useState, useEffect } from 'react'
import WelcomeScreen from '@/components/WelcomeScreen'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import ValueProp from '@/components/ValueProp'
import Screenshots from '@/components/Screenshots'
import FeaturesGrid from '@/components/FeaturesGrid'
import Testimonials from '@/components/Testimonials'
import Stats from '@/components/Stats'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Home() {
  const [showSplash, setShowSplash] = useState(false)
  const [splashDone, setSplashDone] = useState(false)

  useEffect(() => {
    const seen = sessionStorage.getItem('splashSeen')
    if (seen) {
      setSplashDone(true)
    } else {
      setShowSplash(true)
    }
  }, [])

  function handleSplashComplete() {
    sessionStorage.setItem('splashSeen', '1')
    setSplashDone(true)
    setShowSplash(false)
  }

  return (
    <>
      {showSplash && <WelcomeScreen onComplete={handleSplashComplete} />}
      {splashDone && (
        <main className="scroll-smooth">
          <Navigation />
          <Hero />
          <ValueProp />
          <Screenshots />
          <FeaturesGrid />
          <Stats />
          <Testimonials />
          <FinalCTA />
          <Footer />
        </main>
      )}
    </>
  )
}
