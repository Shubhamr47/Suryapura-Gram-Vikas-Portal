import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { focusCards, images } from '../../data/portalData'

function MissionSection() {
  const commitments = [
    'हर महीने ग्राम सभा में विकास कार्यों की साफ समीक्षा',
    'हर परिवार की जरूरत के अनुसार सेवा, दस्तावेज़ और योजना मदद',
    'युवा, किसान, महिलाएं और बुजुर्गों के लिए अलग सहायता डेस्क',
  ]

  return (
    <section id="mission" className="bg-emerald-50/70 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeader
            align="left"
            eyebrow="हमारा मिशन"
            title="गांव का विकास आसान, भरोसेमंद और सबके सामने साफ दिखे।"
            text="सूर्यपुरा में पंचायत, परिवार, स्वयंसेवक और प्रशासन को एक साथ जोड़कर शिक्षा, सरकारी योजनाएँ, डिजिटल सेवाएँ और सामुदायिक भागीदारी को मजबूत करना हमारा लक्ष्य है।"
          />
          <div className="space-y-4">
            {commitments.map((item, index) => (
              <motion.div
                key={item}
                className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm"
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={21} />
                <p className="font-semibold text-slate-700">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* TODO: Replace with Indian village/rural images before final submission. */}
          <img
            src={images.road}
            alt="भारतीय गांव की सड़क और विकास पर चर्चा के लिए सामुदायिक स्थान"
            className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-2xl"
            loading="lazy"
          />
          <div className="mt-5 grid grid-cols-2 gap-4">
            {focusCards.map((card) => {
              const Icon = card.icon
              return (
                <div key={card.label} className="premium-card rounded-3xl p-5">
                  <Icon className="mb-3 text-orange-500" />
                  <p className="font-bold text-slate-900">{card.label}</p>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default MissionSection
