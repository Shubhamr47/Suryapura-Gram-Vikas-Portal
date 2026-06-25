import { motion } from 'framer-motion'
import { ArrowRight, Handshake, Heart, Users } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'

function VolunteerSection() {
  const roles = [
    { title: 'शिक्षा मार्गदर्शक', text: 'Reading club, homework circle और scholarship तैयारी में बच्चों की मदद करें।', icon: Heart },
    { title: 'डिजिटल साथी', text: 'Online forms, documents और public service portals इस्तेमाल करने में लोगों की मदद करें।', icon: Users },
    { title: 'फील्ड स्वयंसेवक', text: 'शिविर, survey, स्वास्थ्य camp और ग्राम सभा coordination में सहयोग दें।', icon: Handshake },
  ]

  return (
    <section id="volunteer" className="bg-slate-950 py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            tone="dark"
            align="left"
            eyebrow="स्वयंसेवक"
            title="अपने कौशल को गांव के विकास कार्य से जोड़ें।"
            text="छात्र, शिक्षक, professionals और गांव के लोग साफ जिम्मेदारी वाले roles में जुड़कर सेवा कर सकते हैं।"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {roles.map((role, index) => {
              const Icon = role.icon
              return (
                <motion.article
                  key={role.title}
                  className="rounded-3xl border border-white/10 bg-white/8 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/12"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Icon className="mb-5 text-orange-400" />
                  <h3 className="text-xl font-black">{role.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{role.text}</p>
                </motion.article>
              )
            })}
          </div>
        </div>
        <div className="mt-10 rounded-[2rem] bg-gradient-to-r from-emerald-500 to-teal-500 p-6 shadow-2xl shadow-emerald-950/25 sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-950/70">मदद के लिए तैयार?</p>
              <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">अगले सेवा शिविर के लिए अपनी रुचि दर्ज करें।</h3>
            </div>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-black text-emerald-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-50"
            >
              स्वयंसेवा शुरू करें <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VolunteerSection
