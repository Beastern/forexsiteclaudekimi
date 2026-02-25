'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const plans = [
  {
    name: 'Starter',
    price: 29,
    description: 'Perfect for beginners',
    features: ['5 Trading Pairs', 'Basic AI Signals', 'Email Support', 'Mobile App'],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: 79,
    description: 'For serious traders',
    features: ['Unlimited Pairs', 'Advanced AI', 'Priority Support', 'API Access', 'Custom Strategies'],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 299,
    description: 'For teams & funds',
    features: ['Everything in Pro', 'Dedicated Manager', 'White Label', 'Custom Development', 'SLA Guarantee'],
    cta: 'Contact Sales',
    popular: false,
  },
]

export default function Pricing() {
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null)
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section id="pricing" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div ref={containerRef} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Simple <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Start free, upgrade when you need more power
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredPlan(index)}
              onMouseLeave={() => setHoveredPlan(null)}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-b from-neon-green/20 to-neon-blue/20 border-2 border-neon-green'
                  : 'glass'
              } ${hoveredPlan === index ? 'scale-105 z-10' : 'scale-100'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full bg-neon-green text-black text-sm font-bold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-gray-400 mb-2">/mo</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className="text-neon-green">✓</span>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 rounded-full font-semibold transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-neon-green to-neon-blue text-black'
                    : 'glass hover:bg-white/10'
                }`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
