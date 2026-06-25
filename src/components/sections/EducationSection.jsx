import { BookOpenCheck, Laptop, Medal } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { images, programHighlights } from '../../data/portalData'

function EducationSection() {
  const cards = [
    { title: 'स्मार्ट क्लास', icon: Laptop },
    { title: 'लाइब्रेरी', icon: BookOpenCheck },
    { title: 'छात्रवृत्ति मदद', icon: Medal },
  ]

  return (
    <section id="education" className="bg-orange-50/70 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <SectionHeader
            align="left"
            eyebrow="शिक्षा अभियान"
            title="हर बच्चे को गांव से ही मजबूत शुरुआत मिले।"
            text="स्मार्ट क्लास, लाइब्रेरी, छात्रवृत्ति जानकारी और career guidance को साथ लाकर बच्चों की पढ़ाई को आसान और उपयोगी बनाना हमारा लक्ष्य है।"
          />
          <div className="space-y-4">
            {cards.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="premium-card flex items-center gap-4 rounded-3xl p-5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-orange-100 text-orange-600">
                    <Icon />
                  </span>
                  <p className="text-lg font-bold text-slate-950">{item.title}</p>
                </div>
              )
            })}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {programHighlights.education.map((item) => (
              <p key={item} className="rounded-2xl bg-white/80 p-4 text-sm font-semibold leading-6 text-slate-600 shadow-sm">
                {item}
              </p>
            ))}
          </div>
        </div>
        {/* TODO: Replace with Indian village/rural images before final submission. */}
        <img
          src={images.students}
          alt="भारतीय स्कूल के बच्चे साथ में पढ़ाई करते हुए"
          className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-2xl"
          loading="lazy"
        />
      </div>
    </section>
  )
}

export default EducationSection
