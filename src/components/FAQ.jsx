import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const faqs = [
  {
    q: 'Who can participate in Aurora \'26?',
    a: 'Aurora \'26 is open to all currently enrolled undergraduate and postgraduate students. Each event has its own team-size requirement — check the individual event pages for details.',
  },
  {
    q: 'What events are part of Aurora \'26?',
    a: 'Aurora \'26 features four events: GreenStack Buildathon (12-hour team hackathon), Idea Pitching (1–3 member teams), Debate (individual), and Poster Making (individual). All events are aligned with SDGs and sustainability.',
  },
  {
    q: 'Is there a registration fee?',
    a: 'Yes. GreenStack Buildathon starts at ₹99, Idea Pitching is ₹69 per person, and both Debate and Poster Making are ₹49 per person. Register on Unstop before April 28.',
  },
  {
    q: 'When is the registration deadline?',
    a: 'Registrations open on April 21, 2026 and close on April 28, 2026 at 11:59 PM IST. Late registrations will not be accepted.',
  },
  {
    q: 'Where is Aurora \'26 held?',
    a: 'Aurora \'26 is an in-person event held at Lovely Professional University, Punjab on April 29–30, 2026.',
  },
  {
    q: 'What is the theme of Aurora \'26?',
    a: 'The overarching theme is sustainability and environmental action. All events are aligned with the UN Sustainable Development Goals (SDGs) and Earth Day 2026.',
  },
  {
    q: 'How are participants judged?',
    a: 'Each event has its own judging criteria. Generally, judges evaluate innovation, relevance to SDGs, feasibility, and communication skills. Refer to each event\'s detail page for specific criteria.',
  },
  {
    q: 'What should I bring for Poster Making?',
    a: 'Charts (A3/A2 size) will be provided by the organizers. Participants must bring their own drawing and painting materials — pens, markers, paints, etc. No digital tools are allowed.',
  },
]

function FAQItem({ q, a, isOpen, onToggle, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      className={`rounded-2xl border transition-all duration-300 overflow-hidden
        ${isOpen
          ? 'dark:bg-d-surface/35 bg-l-accent/20 dark:border-d-accent/30 border-l-secondary/40'
          : 'dark:bg-d-surface/15 bg-l-bg/60 dark:border-d-accent/12 border-l-secondary/20'
        }`}
    >
      <button
        onClick={onToggle}
        className="w-full text-left flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 gap-4"
      >
        <span className="text-sm sm:text-base font-semibold dark:text-white text-l-text leading-snug">
          {q}
        </span>
        <span className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center
          border transition-all duration-300
          ${isOpen
            ? 'dark:bg-d-highlight/20 bg-l-text/15 dark:border-d-highlight/40 border-l-text/30'
            : 'dark:bg-d-surface/50 bg-l-accent/20 dark:border-d-accent/20 border-l-secondary/30'
          }`}
        >
          {isOpen
            ? <Minus size={13} className="dark:text-d-highlight text-l-text" strokeWidth={2.5} />
            : <Plus  size={13} className="dark:text-white/60 text-l-text/60" strokeWidth={2.5} />
          }
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{   height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-5 sm:px-6 pb-5 pt-0">
              <p className="text-sm sm:text-base leading-relaxed dark:text-white/60 text-l-text/65">
                {a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)
  const { dark } = useTheme()
  const blobColor = dark
    ? 'radial-gradient(circle, rgba(22,46,147,0.10) 0%, transparent 70%)'
    : 'radial-gradient(circle, rgba(156,213,255,0.05) 0%, transparent 70%)'

  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' })

  return (
    <section id="faq" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute bottom-0 right-0"
          style={{
            width: 'clamp(200px, 40vw, 500px)',
            height: 'clamp(200px, 40vw, 500px)',
            borderRadius: '50%',
            background: blobColor,
            filter: 'blur(60px)',
            transform: 'translate(30%, 30%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-14"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] rounded-full mb-4
            dark:bg-d-surface/60 bg-l-accent/30
            dark:border-d-accent/30 border-l-secondary/40 border
            dark:text-l-accent text-l-text/80">
            Questions
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 dark:text-white text-l-text">
            Everything You Need<br className="hidden sm:block" /> to Know
          </h2>
          <p className="text-base sm:text-lg dark:text-white/55 text-l-text/65 font-light">
            Can't find your answer here? Reach out to our team directly.
          </p>
        </motion.div>

        {/* FAQ list */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              {...faq}
              isOpen={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
              delay={i * 0.04}
            />
          ))}
        </div>

        {/* Contact block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 rounded-2xl border p-6 sm:p-7"
          style={{
            background: dark ? 'rgba(22,46,147,0.10)' : 'rgba(156,213,255,0.12)',
            borderColor: dark ? 'rgba(22,46,147,0.28)' : 'rgba(122,170,206,0.30)',
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-5"
            style={{ color: dark ? 'rgba(156,213,255,0.70)' : '#355872' }}>
            Still have questions? Contact us
          </p>

          {/* General contact */}
          <div className="flex flex-col sm:flex-row gap-4 mb-5">
            <div className="flex-1 rounded-xl px-4 py-3"
              style={{
                background: dark ? 'rgba(8,6,22,0.40)' : 'rgba(255,255,255,0.70)',
                border: `1px solid ${dark ? 'rgba(22,46,147,0.22)' : 'rgba(122,170,206,0.25)'}`,
              }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider mb-0.5"
                style={{ color: dark ? 'rgba(156,213,255,0.55)' : 'rgba(53,88,114,0.55)' }}>
                General Queries
              </p>
              <p className="text-sm font-bold" style={{ color: dark ? '#fff' : '#355872' }}>Yahaesh Balu</p>
              <a href="tel:+919080075081"
                className="text-sm font-medium"
                style={{ color: dark ? '#9CD5FF' : '#355872' }}>
                +91 90800 75081
              </a>
            </div>
          </div>

          {/* GreenStack Buildathon contacts */}
          <p className="text-[11px] font-semibold uppercase tracking-wider mb-3"
            style={{ color: dark ? 'rgba(156,213,255,0.55)' : 'rgba(53,88,114,0.55)' }}>
            GreenStack : Buildathon
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 rounded-xl px-4 py-3"
              style={{
                background: dark ? 'rgba(8,6,22,0.40)' : 'rgba(255,255,255,0.70)',
                border: `1px solid ${dark ? 'rgba(22,46,147,0.22)' : 'rgba(122,170,206,0.25)'}`,
              }}
            >
              <p className="text-sm font-bold" style={{ color: dark ? '#fff' : '#355872' }}>Dakshineswar M</p>
              <a href="tel:+919043909251"
                className="text-sm font-medium"
                style={{ color: dark ? '#9CD5FF' : '#355872' }}>
                +91 90439 09251
              </a>
            </div>
            <div className="flex-1 rounded-xl px-4 py-3"
              style={{
                background: dark ? 'rgba(8,6,22,0.40)' : 'rgba(255,255,255,0.70)',
                border: `1px solid ${dark ? 'rgba(22,46,147,0.22)' : 'rgba(122,170,206,0.25)'}`,
              }}
            >
              <p className="text-sm font-bold" style={{ color: dark ? '#fff' : '#355872' }}>Akshit</p>
              <a href="tel:+919963859792"
                className="text-sm font-medium"
                style={{ color: dark ? '#9CD5FF' : '#355872' }}>
                +91 99638 59792
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
