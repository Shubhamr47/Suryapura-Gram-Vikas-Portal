import { motion } from 'framer-motion'

function SectionHeader({ eyebrow, title, text, align = 'center', tone = 'light' }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center'
  const isDark = tone === 'dark'

  return (
    <motion.div
      className={`mb-10 flex max-w-3xl flex-col ${align === 'left' ? '' : 'mx-auto'} ${alignment}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
    >
      <span
        className={`mb-3 rounded-full border px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] ${
          isDark
            ? 'border-white/10 bg-white/10 text-emerald-200'
            : 'border-emerald-100 bg-emerald-50 text-emerald-700'
        }`}
      >
        {eyebrow}
      </span>
      <h2 className={`text-3xl font-black leading-tight tracking-tight md:text-5xl ${isDark ? 'text-white' : 'text-slate-950'}`}>
        {title}
      </h2>
      {text ? <p className={`mt-4 text-base leading-8 md:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{text}</p> : null}
    </motion.div>
  )
}

export default SectionHeader
