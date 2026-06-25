import { motion } from 'framer-motion'
import SectionHeader from '../common/SectionHeader'
import { pillars } from '../../data/portalData'

function PillarsSection() {
  return (
    <section id="pillars" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="विकास के आधार"
          title="गांव की असली जरूरतों पर बने आठ मुख्य काम।"
          text="हर क्षेत्र में साफ जिम्मेदारी, समय पर काम और लोगों की भागीदारी को जोड़ा गया है।"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <motion.article
                key={pillar.title}
                className="premium-card group rounded-3xl p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04, duration: 0.45 }}
              >
                <div className="mb-5 grid size-13 place-items-center rounded-2xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                  <Icon size={25} />
                </div>
                <h3 className="text-xl font-black text-slate-950">{pillar.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{pillar.text}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default PillarsSection
