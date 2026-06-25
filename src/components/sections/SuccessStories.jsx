import { motion } from 'framer-motion'
import SectionHeader from '../common/SectionHeader'
import { stories } from '../../data/portalData'

function SuccessStories() {
  return (
    <section id="stories" className="bg-emerald-950 py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tone="dark"
          eyebrow="सफलता की कहानियाँ"
          title="गांव के लोगों की मेहनत और बदलाव की असली कहानियाँ।"
          text="विकास का सबसे बड़ा प्रमाण घर, स्कूल, खेत और रोज़गार में दिखने वाला बदलाव है।"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {stories.map((story, index) => (
            <motion.article
              key={story.title}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl shadow-emerald-950/30 backdrop-blur"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              {/* TODO: Replace with Indian village/rural images before final submission. */}
              <img src={story.image} alt={story.title} className="h-56 w-full object-cover" loading="lazy" />
              <div className="p-6">
                <span className="rounded-full bg-orange-400 px-4 py-2 text-sm font-black text-slate-950">{story.metric}</span>
                <h3 className="mt-5 text-2xl font-black leading-tight">{story.title}</h3>
                <p className="mt-3 leading-7 text-emerald-50/82">{story.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SuccessStories
