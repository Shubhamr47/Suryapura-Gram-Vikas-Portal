import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { timeline } from '../../data/portalData'

function InfrastructureTimeline() {
  return (
    <section id="infrastructure" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="विकास कार्य समयरेखा"
          title="योजना से पूरा होने तक हर सार्वजनिक काम साफ दिखे।"
          text="इससे गांव के लोग समझ पाते हैं कि कौन सा काम पूरा हुआ, कौन सा चल रहा है और आगे क्या योजना है।"
        />
        <div className="relative mx-auto max-w-5xl">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-emerald-200 md:block" />
          <div className="grid gap-5">
            {timeline.map((item, index) => (
              <motion.article
                key={item.year}
                className="premium-card relative rounded-3xl p-6 md:ml-14"
                initial={{ opacity: 0, x: -22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <span className="absolute -left-14 top-6 hidden size-10 place-items-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-800/20 md:grid">
                  <CheckCircle2 size={20} />
                </span>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-2xl font-black text-slate-950">{item.title}</h3>
                  <span className="w-fit rounded-full bg-emerald-50 px-4 py-2 text-sm font-black text-emerald-700">{item.year}</span>
                </div>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default InfrastructureTimeline
