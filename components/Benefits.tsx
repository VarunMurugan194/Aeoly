'use client'

import Link from 'next/link'

export default function Benefits() {
  const benefits = [
    'Increased AI Visibility',
    'Accurate Content',
    'Higher Trust From AI Models and Users'
  ]

  return (
    <section id="benefits" className="py-32 px-4">
      <div className="max-w-[1072px] mx-auto">
        <div className="flex flex-col lg:flex-row-reverse gap-16 items-start">
          {/* Right Side - Image */}
          <div className="w-full lg:w-1/2 lg:min-w-[588px]">
            <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100 p-10">
              <div className="w-full aspect-[0.826] bg-white rounded-2xl shadow-lg p-8">
                {/* Placeholder for budget UI image */}
                <div className="h-full bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center text-neutral-10 w-full">
                    <div className="text-sm mb-4">Budget UI Preview</div>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {['$18,090', '$22,090', '$2,325', '89.3%'].map((val, i) => (
                        <div key={i} className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="h-6 bg-gray-200 rounded mb-2"></div>
                          <div className="text-lg font-semibold">{val}</div>
                        </div>
                      ))}
                    </div>
                    <div className="h-32 bg-gradient-to-r from-green-100 to-green-200 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Left Side - Content */}
          <div className="w-full lg:w-1/2 flex flex-col gap-12">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <div className="text-sm uppercase tracking-wider font-semibold text-neutral-20">
                  Benefits
                </div>
                <h2 className="text-4xl md:text-5xl font-semibold text-neutral-30 leading-tight">
                  Boost your AI search rankings with accurate, optimized content
                </h2>
                <p className="text-lg text-neutral-20 leading-relaxed">
                  Aeoly ensures your startup appears where it matters — across AI answer engines. Improve visibility, credibility, and traffic using real-time audits and automatically structured context
                </p>
              </div>
              <Link
                href="/auth"
                className="w-fit px-6 py-3 bg-neutral-30 text-white rounded-full font-medium hover:bg-neutral-20 transition-colors"
              >
                Get Started
              </Link>
            </div>

            {/* Benefit Pills */}
            <div className="grid grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className={`px-4 py-3 bg-beige-10 rounded-full text-neutral-30 font-medium text-center hover:bg-beige-20 transition-colors ${
                    index === 2 ? 'col-span-2' : ''
                  }`}
                >
                  {benefit}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

