'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="px-4 pb-10">
      <div className="max-w-[1072px] mx-auto">
        <div className="bg-white/25 backdrop-blur-sm rounded-3xl p-10">
          <div className="flex flex-col md:flex-row justify-between gap-12 mb-8">
            {/* Left Column */}
            <div className="flex flex-col gap-6 max-w-[240px]">
              <div className="flex flex-col gap-4">
                <Link href="/" className="text-2xl font-semibold text-neutral-30">
                  Aeoly
                </Link>
                <p className="text-neutral-20 leading-relaxed">
                  Your Number One AI GEO Software for Startups
                </p>
              </div>

              {/* Social Media Links */}
              <div className="flex items-center gap-3">
                <Link
                  href="https://www.linkedin.com/in/leon-chike-39b753324/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-neutral-30 rounded-lg flex items-center justify-center text-white hover:bg-neutral-20 transition-colors"
                >
                  <span className="text-sm font-bold">in</span>
                </Link>
                <Link
                  href="https://x.com/LeonC7303"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-neutral-30 rounded-lg flex items-center justify-center text-white hover:bg-neutral-20 transition-colors"
                >
                  <span className="text-sm font-bold">𝕏</span>
                </Link>
              </div>
            </div>

            {/* Right Column - Pages */}
            <div className="flex flex-col gap-4">
              <div className="text-sm uppercase tracking-wider font-semibold text-neutral-20 mb-2">
                Pages
              </div>
              <div className="flex flex-col gap-4">
                <Link
                  href="/"
                  className="text-neutral-20 hover:text-neutral-30 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="#features"
                  className="text-neutral-20 hover:text-neutral-30 transition-colors"
                >
                  Features
                </Link>
                <Link
                  href="#pricing"
                  className="text-neutral-20 hover:text-neutral-30 transition-colors"
                >
                  Pricing
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 border-t border-neutral-10/20">
            <p className="text-neutral-20 text-sm text-center">
              © 2025 Aeoly — Made By: Varun and Anish
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}



