'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-[1072px] mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-semibold text-neutral-30">
            Aeoly
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-neutral-20 hover:text-neutral-30 transition-colors">
              Features
            </Link>
            <Link href="#benefits" className="text-neutral-20 hover:text-neutral-30 transition-colors">
              Benefits
            </Link>
            <Link href="#pricing" className="text-neutral-20 hover:text-neutral-30 transition-colors">
              Pricing
            </Link>
          </div>

          {/* CTA Button */}
          <Link
            href="/auth"
            className="px-6 py-3 bg-neutral-30 text-white rounded-full font-medium hover:bg-neutral-20 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}

