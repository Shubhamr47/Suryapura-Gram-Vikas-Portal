import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, CheckCircle2, Handshake, ShieldCheck } from 'lucide-react'
import { images } from '../../data/portalData'
import { scrollToSection } from '../../utils/scrollToSection'

function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28">
      <div className="absolute inset-0">
        {/* TODO: Replace with Indian village/rural images before final submission. */}
        <img
          src={images.village}
          alt="भारतीय गांव की सड़क और हरियाली वाला शांत विकास दृश्य"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white via-white/88 to-emerald-950/62" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/82 px-4 py-2 text-sm font-bold text-emerald-700 shadow-sm backdrop-blur">
            <ShieldCheck size={17} /> पारदर्शी पंचायत, गांव की भागीदारी
          </span>
          <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            मिलकर बनाएँ सूर्यपुरा का बेहतर कल
          </h1>
          <motion.p
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 sm:text-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.8 }}
          >
            शिक्षा, किसान, सड़क, पंचायत और डिजिटल पहचान के साथ आत्मनिर्भर गांव की ओर।
            सूर्यपुरा ग्राम विकास पोर्टल गांव के हर परिवार को शिक्षा, सरकारी योजनाओं,
            डिजिटल सेवाओं और विकास कार्यों से जोड़ने का एक प्रयास है।
          </motion.p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => scrollToSection('schemes')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-7 py-4 font-bold text-white shadow-xl shadow-emerald-800/25 transition hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              हमारी योजनाएँ <ArrowRight size={19} />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('volunteer')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-orange-200 bg-white/85 px-7 py-4 font-bold text-orange-600 shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:bg-orange-50"
            >
              मिशन से जुड़ें <Handshake size={19} />
            </button>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md lg:max-w-lg"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.75 }}
        >
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] border-8 border-white bg-white shadow-2xl shadow-slate-950/20">
            {/* TODO: Replace with Indian village/rural images before final submission. */}
            <img
              src={images.leader}
              alt="खेत में खड़ा भरोसेमंद भारतीय ग्रामीण विकास प्रतिनिधि"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
          <motion.div
            className="glass-panel absolute -left-3 top-12 rounded-3xl p-4 sm:-left-8"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            <p className="text-sm font-bold text-slate-950">100% पारदर्शिता</p>
            <p className="text-xs text-slate-500">हर आवेदन की जानकारी</p>
          </motion.div>
          <motion.div
            className="absolute -right-2 bottom-16 rounded-3xl bg-emerald-600 p-4 text-white shadow-xl shadow-emerald-900/25 sm:-right-8"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 4.5 }}
          >
            <CheckCircle2 className="mb-2" />
            <p className="text-sm font-bold">1,200+ परिवार जुड़े</p>
          </motion.div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection('stats')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-sm font-semibold text-slate-700 md:flex"
        aria-label="आंकड़ों तक जाएँ"
      >
        <span>आगे देखें</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown size={22} />
        </motion.span>
      </button>
    </section>
  )
}

export default HeroSection
