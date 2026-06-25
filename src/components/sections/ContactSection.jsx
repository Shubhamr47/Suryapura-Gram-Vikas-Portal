import { Mail, MapPin, Phone, Send } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { SITE } from '../../constants/site'
import { contactCards } from '../../data/portalData'

function ContactSection() {
  return (
    <section id="contact" className="bg-emerald-50/70 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeader
            align="left"
            eyebrow="संपर्क"
            title="सेवा, सुझाव और सहायता के लिए पंचायत टीम से जुड़ें।"
            text="योजना मदद, कार्यक्रम जानकारी, शिकायत support, स्वयंसेवक coordination और विकास सुझाव के लिए संपर्क डेस्क का उपयोग करें।"
          />
          <div className="space-y-4">
            <p className="flex items-start gap-3 rounded-2xl bg-white p-4 font-semibold text-slate-700 shadow-sm">
              <MapPin className="mt-1 shrink-0 text-emerald-600" /> {SITE.address}
            </p>
            <p className="flex items-center gap-3 rounded-2xl bg-white p-4 font-semibold text-slate-700 shadow-sm">
              <Phone className="shrink-0 text-emerald-600" /> {SITE.phone}
            </p>
            <p className="flex items-center gap-3 rounded-2xl bg-white p-4 font-semibold text-slate-700 shadow-sm">
              <Mail className="shrink-0 text-emerald-600" /> {SITE.email}
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {contactCards.map((card) => {
              const Icon = card.icon
              return (
                <div key={card.label} className="rounded-3xl bg-white p-5 shadow-sm">
                  <Icon className="mb-3 text-orange-500" />
                  <p className="font-black text-slate-950">{card.label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-500">{card.value}</p>
                </div>
              )
            })}
          </div>
        </div>

        <form className="glass-panel rounded-[2rem] p-5 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">पूरा नाम</span>
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">मोबाइल नंबर</span>
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-bold text-slate-700">विषय</span>
            <select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100">
              <option>योजना सहायता</option>
              <option>स्वयंसेवक रुचि</option>
              <option>विकास कार्य सुझाव</option>
              <option>कार्यक्रम जानकारी</option>
            </select>
          </label>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-bold text-slate-700">संदेश</span>
            <textarea
              className="min-h-36 w-full resize-y rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />
          </label>
          <button
            type="button"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-4 font-black text-white shadow-lg shadow-emerald-700/25 transition hover:-translate-y-0.5 hover:bg-emerald-700"
          >
            संदेश भेजें <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  )
}

export default ContactSection
