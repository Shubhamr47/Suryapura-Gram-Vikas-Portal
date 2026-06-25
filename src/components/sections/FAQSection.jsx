import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import { faqs } from '../../data/portalData'

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <SectionHeader
          align="left"
          eyebrow="सवाल-जवाब"
          title="सेवा डेस्क जाने से पहले आसान जवाब।"
          text="साफ जानकारी से उलझन कम होती है और लोग पहली बार में सही कागज़ लेकर आते हैं।"
        />
        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <article key={item.question} className="rounded-3xl border border-slate-100 bg-white shadow-lg shadow-slate-900/5">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="text-lg font-black text-slate-950">{item.question}</span>
                  <ChevronDown className={`shrink-0 text-emerald-600 transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen ? <p className="px-5 pb-5 leading-8 text-slate-600">{item.answer}</p> : null}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQSection
