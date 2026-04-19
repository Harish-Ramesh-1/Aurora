import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy, Star } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const prizes = [
  {
    rank:    '🥇',
    tier:    'Grand Prize',
    amount:  '₹1,50,000',
    perks:   ['Cash Award', 'Incubation Fast-Track', 'VC Intro Sessions', 'AURORA Hall of Fame', 'Internship Offers'],
    highlight: true,
  },
  {
    rank:    '🥈',
    tier:    'First Runner-Up',
    amount:  '₹75,000',
    perks:   ['Cash Award', 'Mentorship Package', 'Cloud Credits Worth ₹2L', 'Swag Kit'],
    highlight: false,
  },
  {
    rank:    '🥉',
    tier:    'Second Runner-Up',
    amount:  '₹50,000',
    perks:   ['Cash Award', 'Cloud Credits', 'Premium Swag Kit', 'Certificate of Excellence'],
    highlight: false,
  },
]

export default function Prizes() {
  const { dark } = useTheme()
  const blobColor = dark
    ? 'radial-gradient(circle, rgba(22,46,147,0.12) 0%, transparent 70%)'
    : 'radial-gradient(circle, rgba(156,213,255,0.06) 0%, transparent 70%)'

  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' })

  return (
    <section id="prizes" className="relative py-24 sm:py-32 overflow-hidden">
      {/* BG blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-1/2 right-0"
          style={{
            width: 'clamp(200px, 40vw, 550px)',
            height: 'clamp(200px, 40vw, 550px)',
            borderRadius: '50%',
            background: blobColor,
            filter: 'blur(64px)',
            transform: 'translate(40%, -50%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-16"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] rounded-full mb-4
            dark:bg-d-surface/60 bg-l-accent/30
            dark:border-d-accent/30 border-l-secondary/40 border
            dark:text-l-accent text-l-text/80">
            Rewards
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 dark:text-white text-l-text">
            ₹5 Lakh+ in Prizes
          </h2>
          <p className="text-base sm:text-lg max-w-xl mx-auto dark:text-white/55 text-l-text/65 font-light">
            Win cash, access, and opportunities that go further than money.
          </p>
        </motion.div>

        {/* Main prizes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">
          {prizes.map(({ rank, tier, amount, perks, highlight }, i) => (
            <motion.div
              key={tier}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              viewport={{ once: true, margin: '-40px' }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className={`relative rounded-2xl p-6 sm:p-7 flex flex-col
                transition-all duration-300 border
                ${highlight
                  ? 'dark:bg-d-highlight/12 bg-l-text/8 dark:border-d-highlight/35 border-l-text/30 dark:shadow-[0_0_40px_rgba(47,47,228,0.18)] order-first sm:order-none sm:-mt-4'
                  : 'dark:bg-d-surface/20 bg-l-bg/70 dark:border-d-accent/15 border-l-secondary/25'
                }
                backdrop-blur-sm`}
            >
              {highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full
                    dark:bg-d-highlight bg-l-text dark:text-white text-l-bg">
                    Top Prize
                  </span>
                </div>
              )}

              <div className="text-3xl mb-3">{rank}</div>
              <div className="text-xs font-semibold uppercase tracking-widest mb-1.5
                dark:text-l-accent/80 text-l-secondary">
                {tier}
              </div>
              <div className={`text-3xl sm:text-4xl font-black mb-5
                ${highlight ? 'dark:text-white text-l-text' : 'dark:text-white/90 text-l-text/90'}`}>
                {amount}
              </div>

              <ul className="flex flex-col gap-2 mt-auto">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2 text-sm dark:text-white/65 text-l-text/70">
                    <Star size={12} className="dark:text-d-highlight text-l-text shrink-0" fill="currentColor" />
                    {perk}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
