import { motion } from 'framer-motion'
import SectionHeader from '../common/SectionHeader'
import { gallery } from '../../data/portalData'

function GallerySection() {
  return (
    <section id="gallery" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="गांव की झलकियाँ"
          title="गांव की झलकियाँ"
          text="ग्राम सभा, प्रशिक्षण कार्यक्रम, स्वास्थ्य शिविर और विकास कार्यों की झलक।"
        />
        <div className="grid auto-rows-[18rem] gap-4 md:grid-cols-3">
          {gallery.map((item, index) => (
            <motion.figure
              key={item.title}
              className={`group relative overflow-hidden rounded-3xl shadow-xl shadow-slate-950/10 ${
                index === 0 || index === 3 ? 'md:row-span-2' : ''
              }`}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              {/* TODO: Replace with Indian village/rural images before final submission. */}
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/86 to-transparent p-5 pt-16">
                <p className="text-lg font-black text-white">{item.title}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GallerySection
