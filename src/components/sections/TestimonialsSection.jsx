import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { testimonials } from '../../data/portalData'

function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="गांव की आवाज़"
          title="लोग अपने रोज़मर्रा के जीवन में बदलाव महसूस कर रहे हैं।"
          text="गांव वालों की राय से सेवाएँ जिम्मेदार रहती हैं और पंचायत हर महीने बेहतर काम कर पाती है।"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.figure
              key={item.name}
              className="premium-card rounded-3xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Quote className="mb-5 text-emerald-600" size={34} />
              <blockquote className="leading-8 text-slate-700">"{item.quote}"</blockquote>
              <figcaption className="mt-6 border-t border-slate-100 pt-5">
                <p className="font-black text-slate-950">{item.name}</p>
                <p className="text-sm font-semibold text-emerald-700">{item.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
