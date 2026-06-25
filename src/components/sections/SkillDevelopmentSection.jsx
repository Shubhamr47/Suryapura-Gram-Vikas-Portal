import { motion } from 'framer-motion'
import { BriefcaseBusiness, Cpu, GraduationCap } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { images, programHighlights } from '../../data/portalData'

function SkillDevelopmentSection() {
  const tracks = [
    { title: 'डिजिटल कौशल', icon: Cpu },
    { title: 'रोजगार तैयारी', icon: BriefcaseBusiness },
    { title: 'Career मार्गदर्शन', icon: GraduationCap },
  ]

  return (
    <section id="skills" className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeader
            align="left"
            eyebrow="कौशल विकास"
            title="युवाओं को सम्मानजनक काम और स्थानीय उद्यमिता के लिए तैयार करना।"
            text="छोटी practical training से छात्र, job seekers और युवा उद्यमी skill सीखकर कमाई के नए अवसरों तक पहुंच सकते हैं।"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {tracks.map((track, index) => {
              const Icon = track.icon
              return (
                <motion.div
                  key={track.title}
                  className="premium-card rounded-3xl p-5 text-center"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Icon className="mx-auto mb-3 text-emerald-600" />
                  <p className="font-bold text-slate-950">{track.title}</p>
                </motion.div>
              )
            })}
          </div>
          <div className="mt-6 rounded-3xl bg-slate-950 p-6 text-white shadow-2xl shadow-slate-950/20">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">ट्रेनिंग रास्ता</p>
            <div className="mt-4 grid gap-3">
              {programHighlights.skills.map((item) => (
                <p key={item} className="rounded-2xl bg-white/8 p-4 text-sm font-semibold leading-6 text-slate-200">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
        {/* TODO: Replace with Indian village/rural images before final submission. */}
        <img
          src={images.training}
          alt="भारतीय युवा डिजिटल कौशल और कंप्यूटर प्रशिक्षण लेते हुए"
          className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-2xl"
          loading="lazy"
        />
      </div>
    </section>
  )
}

export default SkillDevelopmentSection
