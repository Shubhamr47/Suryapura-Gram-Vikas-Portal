import { motion } from 'framer-motion'
import { Banknote, HeartHandshake, ShoppingBag } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { images, programHighlights } from '../../data/portalData'

function WomenEmpowermentSection() {
  const metrics = [
    { label: 'सक्रिय SHG', value: '32', icon: HeartHandshake },
    { label: 'बचत जुड़ी', value: 'Rs 18L', icon: Banknote },
    { label: 'स्थानीय उत्पाद', value: '14', icon: ShoppingBag },
  ]

  return (
    <section id="women" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="order-2 lg:order-1">
          {/* TODO: Replace with Indian village/rural images before final submission. */}
          <img
            src={images.women}
            alt="भारतीय ग्रामीण महिलाएं समूह में मिलकर आगे बढ़ते हुए"
            className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-2xl"
            loading="lazy"
          />
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeader
            align="left"
            eyebrow="महिला सशक्तिकरण"
            title="स्वयं सहायता समूहों को भरोसेमंद स्थानीय व्यवसाय से जोड़ना।"
            text="इस कार्यक्रम में बचत, बैंकिंग, उद्यमिता, product packaging और डिजिटल भुगतान की मदद दी जाती है ताकि महिलाएं अपने पैरों पर मजबूती से खड़ी हों।"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {metrics.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  className="rounded-3xl bg-rose-50 p-5"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Icon className="mb-4 text-rose-600" />
                  <p className="text-3xl font-black text-slate-950">{item.value}</p>
                  <p className="text-sm font-bold text-slate-500">{item.label}</p>
                </motion.div>
              )
            })}
          </div>
          <ul className="mt-6 space-y-3">
            {programHighlights.women.map((item) => (
              <li key={item} className="rounded-2xl border border-rose-100 bg-white px-4 py-3 font-semibold text-slate-700 shadow-sm">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default WomenEmpowermentSection
