'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

const monthlyReturns = [
  { month: 'Jan', return: 4.2 },
  { month: 'Feb', return: 6.8 },
  { month: 'Mar', return: 3.5 },
  { month: 'Apr', return: 8.1 },
  { month: 'May', return: 5.4 },
  { month: 'Jun', return: 7.2 },
  { month: 'Jul', return: 9.3 },
  { month: 'Aug', return: 6.1 },
  { month: 'Sep', return: 4.8 },
  { month: 'Oct', return: 8.6 },
  { month: 'Nov', return: 7.9 },
  { month: 'Dec', return: 10.2 },
]

export default function Performance() {
  const containerRef = useRef(null)
  const chartRef = useRef(null)
  const isInView = useInView(chartRef, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section id="performance" ref={containerRef} className="py-32 relative overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-dark via-darker to-dark"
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
            Proven <span className="gradient-text">Performance</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Consistent returns powered by machine learning
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Chart */}
          <motion.div
            ref={chartRef}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="glass rounded-3xl p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold">Monthly Returns</h3>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-neon-green" />
                <span className="text-sm text-gray-400">2024</span>
              </div>
            </div>

            <div className="flex items-end gap-3 h-64">
              {monthlyReturns.map((data, i) => (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={isInView ? { height: `${data.return * 8}%` } : {}}
                    transition={{ duration: 0.8, delay: i * 0.05, ease: 'easeOut' }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-neon-green to-neon-blue relative group cursor-pointer"
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.8 + i * 0.05 }}
                      className="absolute -top-8 left-1/2 -translate-x-1/2 bg-darker px-2 py-1 rounded text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      +{data.return}%
                    </motion.div>
                  </motion.div>
                  <span className="text-xs text-gray-500">{data.month}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {[
              { label: 'Total Return', value: '84.5%', subtext: 'YTD Performance' },
              { label: 'Win Rate', value: '73.2%', subtext: 'Average over 12 months' },
              { label: 'Max Drawdown', value: '-8.4%', subtext: 'Risk managed' },
              { label: 'Sharpe Ratio', value: '2.1', subtext: 'Risk-adjusted returns' },
            ].map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ x: 10 }}
                className="glass rounded-2xl p-6 flex items-center justify-between group cursor-pointer"
              >
                <div>
                  <div className="text-gray-400 text-sm mb-1">{metric.label}</div>
                  <div className="text-3xl font-bold gradient-text">{metric.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{metric.subtext}</div>
                </div>
                <motion.div
                  className="w-12 h-12 rounded-full bg-neon-green/20 flex items-center justify-center"
                  whileHover={{ scale: 1.2, rotate: 180 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-neon-green text-xl">↗</span>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
