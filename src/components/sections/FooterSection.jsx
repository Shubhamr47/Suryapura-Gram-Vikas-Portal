import { Sprout } from 'lucide-react'
import { NAV_LINKS, SITE } from '../../constants/site'
import { scrollToSection } from '../../utils/scrollToSection'

function FooterSection() {
  return (
    <footer className="bg-slate-950 px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <button type="button" onClick={() => scrollToSection('home')} className="flex items-center gap-3 text-left">
          <span className="grid size-11 place-items-center rounded-2xl bg-emerald-600 text-white">
            <Sprout size={23} />
          </span>
          <span>
            <span className="block text-sm font-semibold text-emerald-300">{SITE.shortName}</span>
            <span className="block text-lg font-black">{SITE.name}</span>
          </span>
        </button>
        <div className="flex flex-wrap gap-3">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className="rounded-full bg-white/8 px-4 py-2 text-sm font-bold text-slate-200 transition hover:bg-white/14 hover:text-white"
            >
              {link.label}
            </button>
          ))}
        </div>
        <p className="max-w-sm text-sm leading-6 text-slate-400">
          पारदर्शी ग्राम विकास, जिम्मेदार जन सेवा और सामुदायिक भागीदारी के लिए बनाया गया।
        </p>
      </div>
    </footer>
  )
}

export default FooterSection
