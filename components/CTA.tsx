'use client'

import Link from 'next/link'

export default function CTA() {
  return (
    <section className="py-32 px-4 relative overflow-hidden">
      {/* Cloud Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-blue-100">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="max-w-[800px] mx-auto relative z-10">
        <div className="flex flex-col items-center gap-8 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold text-neutral-30 leading-tight">
            Ready to get started
          </h2>
          <p className="text-lg text-neutral-20">
            Download Dreelio for free. No credit card required.
          </p>
          <Link
            href="/auth"
            className="px-8 py-4 bg-neutral-30 text-white rounded-full font-medium hover:bg-neutral-20 transition-colors text-lg"
          >
            Try Freelio free
          </Link>
        </div>
      </div>
    </section>
  )
}

