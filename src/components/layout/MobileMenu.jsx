import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS, SITE } from '../../constants/site'
import { scrollToSection } from '../../utils/scrollToSection'

function MobileMenu({ open, onClose }) {
  const goTo = (id) => {
    scrollToSection(id)
    onClose()
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-sm lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.nav
            className="ml-auto flex h-full w-[86%] max-w-sm flex-col bg-white p-6 shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          >
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-emerald-700">{SITE.shortName}</p>
                <p className="text-lg font-bold leading-tight text-slate-950">{SITE.name}</p>
              </div>
              <button
                type="button"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-700"
                onClick={onClose}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => goTo(link.href)}
                  className="rounded-2xl px-4 py-4 text-left text-base font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => goTo('volunteer')}
              className="mt-auto rounded-full bg-orange-500 px-5 py-4 font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
            >
              विकास मिशन से जुड़ें
            </button>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default MobileMenu
