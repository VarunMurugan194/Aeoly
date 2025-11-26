'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true)

  const plans = [
    {
      name: 'Dreelio Basic',
      price: 'Free',
      period: '',
      description: 'For solo use with light needs.',
      features: [
        'Unlimited projects',
        'Unlimited clients',
        'Time tracking',
        'CRM'
      ],
      cta: 'Try Freelio free',
      ctaStyle: 'bg-beige-20 text-neutral-30 hover:bg-beige-30',
      highlighted: false
    },
    {
      name: 'Dreelio Premium',
      price: isAnnual ? '$87/mo' : '$189/mo',
      originalPrice: isAnnual ? '$189/mo' : null,
      period: '',
      description: 'For pro use with light needs.',
      features: [
        'Everything in Basic',
        'Invoices & payments',
        'Expense tracking',
        'Income tracking'
      ],
      cta: 'Get started',
      ctaStyle: 'bg-neutral-30 text-white hover:bg-neutral-20',
      highlighted: true,
      badge: 'Save 20%'
    },
    {
      name: 'Dreelio Enterprise',
      price: 'Flexible',
      period: '',
      description: 'For team use with light needs.',
      features: [
        'Everything in Premium',
        'Custom data import',
        'Advanced onboarding',
        'Hubspot integration'
      ],
      cta: 'Contact sales',
      ctaStyle: 'bg-beige-20 text-neutral-30 hover:bg-beige-30',
      highlighted: false
    }
  ]

  return (
    <section id="pricing" className="py-32 px-4">
      <div className="max-w-[1072px] mx-auto">
        <div className="flex flex-col items-center gap-14">
          {/* Header */}
          <div className="flex flex-col items-center gap-5 text-center max-w-[800px]">
            <div className="text-sm uppercase tracking-wider font-semibold text-neutral-20">
              pricing
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold text-neutral-30 leading-tight">
              Simple Pricing, for Serious Startups
            </h2>
          </div>

          {/* Toggle - Only show for Premium plan */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                isAnnual
                  ? 'bg-neutral-30 text-white'
                  : 'bg-beige-20 text-neutral-20'
              }`}
            >
              Annually
            </button>
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                !isAnnual
                  ? 'bg-neutral-30 text-white'
                  : 'bg-beige-20 text-neutral-20'
              }`}
            >
              Monthly
            </button>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-8 ${
                  plan.highlighted
                    ? 'bg-blue-50 shadow-lg border-2 border-blue-100'
                    : 'bg-white'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-30 mb-2">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="inline-block px-3 py-1 bg-accent-green text-white text-xs font-semibold rounded-full">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  {plan.originalPrice && (
                    <div className="text-lg text-neutral-10 line-through mb-1">
                      {plan.originalPrice}
                    </div>
                  )}
                  <div className="text-4xl font-semibold text-neutral-30">
                    {plan.price}
                  </div>
                </div>

                <p className="text-neutral-20 mb-6">{plan.description}</p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <svg
                        className="w-5 h-5 text-neutral-30 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-neutral-20">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.cta === 'Contact sales' ? 'mailto:sales@aeoly.com' : '/auth'}
                  className={`block w-full text-center px-6 py-3 rounded-full font-medium transition-colors ${plan.ctaStyle}`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

