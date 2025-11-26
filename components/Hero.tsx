'use client'

import Link from 'next/link'

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="max-w-[1072px] mx-auto">
        <div className="flex flex-col items-center gap-16">
          {/* Text Content */}
          <div className="flex flex-col items-center gap-10 max-w-[792px] text-center">
            <div className="flex flex-col gap-4">
              <h1 className="text-5xl md:text-6xl font-semibold text-neutral-30 leading-tight tracking-tight">
                Get your business discovered in AI Search — instantly.
              </h1>
              <p className="text-lg md:text-xl text-neutral-20 leading-relaxed max-w-[700px]">
                Aeoly audits your AI search presence, shows where you're missing visibility, and fixes your content with structured context so AI systems can finally surface your startup.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-3">
              <Link
                href="/auth"
                className="px-6 py-3 bg-neutral-30 text-white rounded-full font-medium hover:bg-neutral-20 transition-colors"
              >
                Get Started
              </Link>
              <Link
                href="#features"
                className="px-6 py-3 text-neutral-30 font-medium hover:text-neutral-20 transition-colors"
              >
                See features
              </Link>
            </div>
          </div>

          {/* Dashboard Image */}
          <div className="w-full max-w-[1072px] rounded-2xl overflow-hidden shadow-2xl">
            <div className="w-full aspect-[1.531] bg-gradient-to-br from-blue-50 to-blue-100 relative">
              {/* Placeholder for dashboard image - you can replace with actual image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-full h-full bg-white/80 rounded-lg p-8 m-4">
                    <div className="text-neutral-20 text-sm mb-4">Dashboard Preview</div>
                    <div className="grid grid-cols-4 gap-4 mb-6">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="h-8 bg-neutral-10/20 rounded mb-2"></div>
                          <div className="h-4 bg-neutral-10/10 rounded"></div>
                        </div>
                      ))}
                    </div>
                    <div className="h-48 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

