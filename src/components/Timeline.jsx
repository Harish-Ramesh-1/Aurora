import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { CalendarDays, CheckCircle2 } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const milestones = [
  {
    date:   'Apr 21, 2026',
    label:  'Registrations Open',
    detail: 'Applications open for all four events — GreenStack Buildathon, Idea Pitching, Debate, and Poster Making.',
    done:   true,
  },
  {
    date:   'Apr 28, 2026',
    label:  'Last Date of Registration',
    detail: 'Final deadline to register for all events. All entries must be submitted by 11:59 PM IST.',
    done:   false,
  },
  {
    date:   'Apr 29, 2026',
    label:  'Aurora \'26 — Day 1',
    detail: 'Opening ceremony followed by all events: GreenStack Buildathon kicks off, Idea Pitching presentations, Debate rounds, and Poster Making (60-min creation + presentation).',
    done:   false,
    highlight: true,
  },
  {
    date:   'Apr 30, 2026',
    label:  'Aurora \'26 — Day 2',
    detail: 'GreenStack Buildathon final submissions and live demos. Closing ceremony and prize distribution.',
    done:   false,
    highlight: true,
  },
  {
    date:   'Apr 30, 2026',
    label:  'Winners Announced',
    detail: 'Results declared for all four events at the closing ceremony. Certificates and awards distributed.',
    done:   false,
  },
]

function TimelineItem({ date, label, detail, done, highlight, index, isLast }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
      className="relative flex gap-4 sm:gap-6"
    >
      {/* Line + dot */}
      <div className="flex flex-col items-center">
        <div className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center shrink-0
          border transition-all duration-300
          ${highlight
            ? 'dark:bg-d-highlight/25 bg-l-text/15 dark:border-d-highlight/60 border-l-text/50 dark:shadow-[0_0_16px_rgba(47,47,228,0.3)]'
            : done
              ? 'dark:bg-d-accent/30 bg-l-secondary/30 dark:border-d-accent/50 border-l-secondary/60'
              : 'dark:bg-d-surface/40 bg-l-bg dark:border-d-accent/20 border-l-secondary/25'
          }`}
        >
          {done
            ? <CheckCircle2 size={15} className="dark:text-l-accent text-l-secondary" strokeWidth={2.2} />
            : <CalendarDays size={14} className={`${highlight ? 'dark:text-d-highlight text-l-text' : 'dark:text-white/50 text-l-text/50'}`} strokeWidth={1.8} />
          }
        </div>
        {!isLast && (
          <div className="w-px flex-1 mt-1 dark:bg-d-accent/15 bg-l-secondary/25 min-h-[40px]" />
        )}
      </div>

      {/* Content */}
      <div className={`pb-8 sm:pb-10 flex-1 ${isLast ? 'pb-0' : ''}`}>
        <time className="text-xs font-semibold uppercase tracking-widest mb-1 block
          dark:text-l-accent/80 text-l-secondary">
          {date}
        </time>
        <h3 className={`text-base sm:text-lg font-bold mb-1.5
          ${highlight ? 'dark:text-white text-l-text' : 'dark:text-white/85 text-l-text/85'}`}>
          {label}
        </h3>
        <p className="text-sm leading-relaxed dark:text-white/50 text-l-text/60">
          {detail}
        </p>
      </div>
    </motion.div>
  )
}

export default function Timeline() {
  const { dark } = useTheme()
  const blobColor = dark
    ? 'radial-gradient(circle, rgba(22,46,147,0.12) 0%, transparent 70%)'
    : 'radial-gradient(circle, rgba(156,213,255,0.06) 0%, transparent 70%)'

  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' })

  return (
    <section id="timeline" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute bottom-0 left-0"
          style={{
            width: 'clamp(200px, 40vw, 500px)',
            height: 'clamp(200px, 40vw, 500px)',
            borderRadius: '50%',
            background: blobColor,
            filter: 'blur(60px)',
            transform: 'translate(-30%, 30%)',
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
          className="text-center mb-14 sm:mb-16"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] rounded-full mb-4
            dark:bg-d-surface/60 bg-l-accent/30
            dark:border-d-accent/30 border-l-secondary/40 border
            dark:text-l-accent text-l-text/80">
            Important Dates
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 dark:text-white text-l-text">
            Mark Your Calendar
          </h2>
          <p className="text-base sm:text-lg dark:text-white/55 text-l-text/65 font-light">
            Every milestone counts. Stay ahead of the timeline.
          </p>
        </motion.div>

        {/* Timeline */}
        <div>
          {milestones.map((m, i) => (
            <TimelineItem
              key={m.label + i}
              {...m}
              index={i}
              isLast={i === milestones.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
