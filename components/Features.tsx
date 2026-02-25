'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

const features = [
  {
    icon: '🤖',
    title: 'AI Powered',
    description: 'Machine learning algorithms that adapt to market conditions in real-time',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Execute trades in milliseconds. Never miss an opportunity',
  },
  {
    icon: '🛡️',
    title: 'Risk Management',
    description: 'Built-in stop-loss and take-profit with customizable risk profiles',
  },
  {
    icon: '📊',
    title: 'Live Analytics',
    description: 'Real-time performance tracking with detailed insights',
  },
  {
    icon: '🔒',
    title: 'Bank-Grade Security',
    description: 'Your funds are secured with enterprise-level encryption',
  },
  {
    icon: '🌍',
    title: 'Global Markets',
    description: 'Trade forex pairs from all major markets worldwide',
  },
]

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass rounded-2xl p-8 cursor-pointer group"
    >
      <motion.div
        className="text-4xl mb-4"
        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
        transition={{ duration: 0.5 }}
      >
        {feature.icon}
      </motion.div>
      <h3 className="text-xl font-bold mb-2 group-hover:text-neon-green transition-colors">
        {feature.title}
      </h3>
      <p className="text-gray-400">{feature.description}</p>
    </motion.div>
  )
}

export default function Features() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section id="features" ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 grid-bg opacity-30"
        style={{ y: backgroundY }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Traders Choose <span className="gradient-text">BotTrade</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Advanced technology meets intuitive design for the ultimate trading experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
