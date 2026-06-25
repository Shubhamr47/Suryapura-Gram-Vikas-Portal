import { motion } from 'framer-motion'
import { CalendarDays, Clock, MapPin } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { events } from '../../data/portalData'

function EventsSection() {
  return (
    <section id="events" className="bg-orange-50/70 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="आने वाले कार्यक्रम"
          title="शिविर और कार्यशालाएँ, तारीख और जगह के साथ।"
          text="दस्तावेज़ सहायता, किसान सेवा, training और महिला उद्यम कार्यक्रम के लिए लोग पहले से तैयारी कर सकते हैं।"
        />
        <div className="grid gap-5 lg:grid-cols-4">
          {events.map((event, index) => (
            <motion.article
              key={event.title}
              className="premium-card rounded-3xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-orange-100 text-orange-600">
                <CalendarDays />
              </div>
              <p className="text-sm font-black uppercase tracking-[0.16em] text-emerald-700">{event.date}</p>
              <h3 className="mt-3 text-xl font-black text-slate-950">{event.title}</h3>
              <div className="mt-4 space-y-2 text-sm font-semibold text-slate-500">
                <p className="flex items-center gap-2">
                  <Clock size={16} /> {event.time}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={16} /> {event.place}
                </p>
              </div>
              <p className="mt-4 leading-7 text-slate-600">{event.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EventsSection
