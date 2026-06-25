import { motion } from 'framer-motion'
import { ArrowRight, FileCheck2 } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { schemes } from '../../data/portalData'

function SchemesSection() {
  return (
    <section id="schemes" className="bg-slate-950 py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tone="dark"
          eyebrow="सरकारी योजनाएँ"
          title="योजना, पात्रता और सहायता की जानकारी एक जगह।"
          text="हर योजना को सरल भाषा में रखा गया है ताकि गांव के लोग जल्दी समझ सकें और सही कदम ले सकें।"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {schemes.map((scheme, index) => (
            <motion.div
              key={scheme.title}
              className="group rounded-3xl border border-white/10 bg-white/8 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/12 hover:shadow-2xl hover:shadow-emerald-950/30"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.45 }}
            >
              <FileCheck2 className="mb-6 text-orange-400 transition group-hover:scale-110" size={30} />
              <h3 className="text-xl font-bold">{scheme.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{scheme.text}</p>
              <button type="button" className="mt-6 inline-flex items-center gap-2 font-bold text-emerald-300">
                जानकारी देखें <ArrowRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SchemesSection
