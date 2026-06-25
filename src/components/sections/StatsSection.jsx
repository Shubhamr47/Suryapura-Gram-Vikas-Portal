import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { stats } from '../../data/portalData'

function AnimatedNumber({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { duration: 1800, bounce: 0 })
  const rounded = useTransform(springValue, (latest) => Math.round(latest).toLocaleString('en-IN'))

  useEffect(() => {
    if (inView) {
      motionValue.set(value)
    }
  }, [inView, motionValue, value])

  return <motion.span ref={ref}>{rounded}</motion.span>
}

function StatsSection() {
  return (
    <section id="stats" className="relative bg-white py-14">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.label}
              className="premium-card rounded-3xl p-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Icon size={24} />
              </div>
              <p className="text-4xl font-black text-slate-950">
                <AnimatedNumber value={item.value} />
                {item.suffix}
              </p>
              <p className="mt-2 font-semibold text-slate-500">{item.label}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

export default StatsSection
