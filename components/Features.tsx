'use client'

import Link from 'next/link'

export default function Features() {
  const features = [
    'AI Search Auditor',
    'Updated Info',
    'Track Competition',
    'Optimize Content'
  ]

  return (
    <section id="features" className="py-32 px-4">
      <div className="max-w-[1072px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left Side - Image */}
          <div className="w-full lg:w-1/2 lg:min-w-[588px]">
            <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100 p-10">
              <div className="w-full aspect-[0.826] bg-white rounded-2xl shadow-lg p-8">
                {/* Placeholder for project UI image */}
                <div className="h-full bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center text-neutral-10">
                    <div className="text-sm mb-2">Project UI Preview</div>
                    <div className="space-y-3">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="h-12 bg-white rounded border-l-4 border-yellow-400 flex items-center px-4">
                          <div className="w-3 h-3 rounded-full bg-green-500 mr-3"></div>
                          <div className="flex-1 h-4 bg-gray-200 rounded"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="w-full lg:w-1/2 flex flex-col gap-12">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <div className="text-sm uppercase tracking-wider font-semibold text-neutral-20">
                  Features
                </div>
                <h2 className="text-4xl md:text-5xl font-semibold text-neutral-30 leading-tight">
                  Everything you need to optimize your AI search presence, all in one place
                </h2>
                <p className="text-lg text-neutral-20 leading-relaxed">
                  Aeoly helps you audit AI search visibility, correct missing context, improve discoverability, and maintain accurate structured information across AI models
                </p>
              </div>
              <Link
                href="/auth"
                className="w-fit px-6 py-3 bg-neutral-30 text-white rounded-full font-medium hover:bg-neutral-20 transition-colors"
              >
                Get Started
              </Link>
            </div>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="px-4 py-3 bg-beige-10 rounded-full text-neutral-30 font-medium text-center hover:bg-beige-20 transition-colors"
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

