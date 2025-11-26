'use client'

import Link from 'next/link'

export default function Community() {
  const platforms = [
    {
      icon: '𝕏',
      followers: '15.2K followers',
      name: 'X/Twitter',
      description: 'Stay updated on new features and discover how others are using Dreelio.',
      link: 'https://x.com/Leonc7303',
      cta: 'Follow us'
    },
    {
      icon: '▶',
      subscribers: '32k subscribers',
      name: 'YouTube',
      description: 'Tips, tutorials, and in-depth feature guides to inspire and enhance your Dreelio workflow.',
      link: 'https://www.youtube.com/@Framer',
      cta: 'Subscribe'
    }
  ]

  return (
    <section className="py-32 px-4">
      <div className="max-w-[952px] mx-auto">
        <div className="flex flex-col items-center gap-14">
          {/* Header */}
          <div className="flex flex-col items-center gap-5 text-center max-w-[800px]">
            <div className="text-sm uppercase tracking-wider font-semibold text-neutral-20">
              Community
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold text-neutral-30 leading-tight">
              Stay in the loop
            </h2>
          </div>

          {/* Community Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {platforms.map((platform, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-neutral-30 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                    {platform.icon}
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-neutral-10 mb-1">
                      {platform.followers || platform.subscribers}
                    </div>
                    <h3 className="text-2xl font-semibold text-neutral-30">
                      {platform.name}
                    </h3>
                  </div>
                </div>

                <p className="text-neutral-20 mb-6 leading-relaxed">
                  {platform.description}
                </p>

                <Link
                  href={platform.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 bg-beige-20 text-neutral-30 rounded-full font-medium hover:bg-beige-30 transition-colors"
                >
                  {platform.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}



