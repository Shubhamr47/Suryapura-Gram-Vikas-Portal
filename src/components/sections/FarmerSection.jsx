import { motion } from 'framer-motion'
import { Droplets, IndianRupee, Wheat } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { images, programHighlights } from '../../data/portalData'

function FarmerSection() {
  const cards = [
    { title: 'मिट्टी जांच', icon: Wheat },
    { title: 'पानी योजना', icon: Droplets },
    { title: 'मंडी जुड़ाव', icon: IndianRupee },
  ]

  return (
    <section id="farmers" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* TODO: Replace with Indian village/rural images before final submission. */}
        <motion.img
          src={images.farmers}
          alt="भारतीय किसान खेत में मिलकर खेती का काम करते हुए"
          className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-2xl"
          loading="lazy"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        />
        <div>
          <SectionHeader
            align="left"
            eyebrow="किसान सहायता"
            title="खेती में सही सलाह, पानी की बचत और बेहतर मंडी से जोड़ना।"
            text="सूर्यपुरा के किसानों को फसल सलाह, मिट्टी जांच, सिंचाई planning और मंडी भाव की जानकारी देकर खेती को ज्यादा मजबूत और भरोसेमंद बनाना हमारा प्रयास है।"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {cards.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="rounded-3xl bg-emerald-50 p-5 text-center transition hover:-translate-y-1 hover:bg-emerald-100">
                  <Icon className="mx-auto mb-3 text-emerald-600" />
                  <p className="font-bold text-slate-900">{item.title}</p>
                </div>
              )
            })}
          </div>
          <ul className="mt-6 space-y-3">
            {programHighlights.farmer.map((item) => (
              <li key={item} className="rounded-2xl border border-emerald-100 bg-white px-4 py-3 font-semibold text-slate-700 shadow-sm">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default FarmerSection
