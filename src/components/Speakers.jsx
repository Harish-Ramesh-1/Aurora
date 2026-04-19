import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Share2, Briefcase } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const speakers = [
  {
    name:    'Dr. Priya Nair',
    role:    'AI Research Lead',
    org:     'DeepMind',
    avatar:  'PN',
    color:   '#162E93',
  },
  {
    name:    'Arjun Mehta',
    role:    'Co-Founder & CTO',
    org:     'RazorEdge Labs',
    avatar:  'AM',
    color:   '#2F2FE4',
  },
  {
    name:    'Sofia Zhang',
    role:    'Principal Engineer',
    org:     'Linear',
    avatar:  'SZ',
    color:   '#1A1953',
  },
  {
    name:    'Krish Venkat',
    role:    'General Partner',
    org:     'Surge Capital',
    avatar:  'KV',
    color:   '#162E93',
  },
  {
    name:    'Ananya Iyer',
    role:    'Head of Design',
    org:     'Figma (India)',
    avatar:  'AI',
    color:   '#2F2FE4',
  },
  {
    name:    'Rahul Sharma',
    role:    'Dev Advocate',
    org:     'Vercel',
    avatar:  'RS',
    color:   '#1A1953',
  },
]

function SpeakerCard({ name, role, org, avatar, color, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.07 }}
      whileHover={{ y: -3, transition: { duration: 0.22 } }}
      className="group relative rounded-2xl p-5 sm:p-6
        dark:bg-d-surface/20 bg-l-bg/70
        dark:border-d-accent/15 border-l-secondary/25 border
        backdrop-blur-sm transition-all duration-300
        dark:hover:border-d-accent/30 hover:border-l-secondary/45
        dark:hover:bg-d-surface/35 hover:bg-l-accent/20"
    >
      {/* Avatar */}
      <div
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl mb-4 flex items-center justify-center
          text-white text-lg sm:text-xl font-bold shrink-0
          group-hover:scale-105 transition-transform duration-300"
        style={{ background: `${color}cc` }}
      >
        {avatar}
      </div>

      <h3 className="text-sm sm:text-base font-bold mb-0.5 dark:text-white text-l-text">
        {name}
      </h3>
      <p className="text-xs sm:text-sm dark:text-white/60 text-l-text/60 mb-1">
        {role}
      </p>
      <p className="text-xs font-semibold dark:text-l-accent text-l-secondary">
        {org}
      </p>

      {/* Social links */}
      <div className="flex gap-2 mt-4">
        {[Share2, Briefcase].map((Icon, i) => (
          <button
            key={i}
            aria-label={i === 0 ? 'Twitter' : 'LinkedIn'}
            className="w-8 h-8 rounded-lg flex items-center justify-center
              dark:bg-d-bg/50 bg-l-accent/20
              dark:border-d-accent/15 border-l-secondary/25 border
              dark:text-white/50 text-l-text/50
              dark:hover:text-white hover:text-l-text
              transition-all duration-200"
          >
            <Icon size={13} strokeWidth={1.8} />
          </button>
        ))}
      </div>
    </motion.div>
  )
}

export default function Speakers() {
  const { dark } = useTheme()
  const blobColor = dark
    ? 'radial-gradient(circle, rgba(22,46,147,0.10) 0%, transparent 70%)'
    : 'radial-gradient(circle, rgba(156,213,255,0.05) 0%, transparent 70%)'

  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' })

  return (
    <section id="speakers" className="relative py-24 sm:py-32 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2"
          style={{
            width: 'clamp(300px, 60vw, 700px)',
            height: 'clamp(200px, 35vw, 450px)',
            borderRadius: '50%',
            background: blobColor,
            filter: 'blur(60px)',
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
            Mentors & Judges
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 dark:text-white text-l-text">
            Learn from the Best
          </h2>
          <p className="text-base sm:text-lg max-w-xl mx-auto dark:text-white/55 text-l-text/65 font-light">
            World-class practitioners who've shipped at scale will guide, judge, and invest in your ideas.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {speakers.map((speaker, i) => (
            <SpeakerCard key={speaker.name} {...speaker} index={i} />
          ))}
        </div>

        {/* More on the way note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-8 text-sm dark:text-white/40 text-l-text/50"
        >
          + 25 more mentors across all tracks &nbsp;·&nbsp; Full roster releasing April 10
        </motion.p>
      </div>
    </section>
  )
}
