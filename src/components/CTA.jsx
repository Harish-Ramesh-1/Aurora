import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, MessageCircle, Mail } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { dark } = useTheme()

  // Center glow: dark = #162E93 controlled, light = #9CD5FF barely-there
  const centerGlow = dark
    ? 'radial-gradient(ellipse, rgba(22,46,147,0.20) 0%, rgba(26,25,83,0.10) 45%, transparent 70%)'
    : 'radial-gradient(ellipse, rgba(156,213,255,0.07) 0%, transparent 70%)'

  // "the Future?" text gradient — dark: #2F2FE4→#9CD5FF, light: #162E93→#355872
  const textGradient = dark
    ? 'linear-gradient(135deg, #2F2FE4 0%, #9CD5FF 100%)'
    : 'linear-gradient(135deg, #162E93 0%, #355872 100%)'

  return (
    <section id="register" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Rich aurora bg */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto"
          style={{
            width: 'clamp(360px, 75vw, 900px)',
            height: 'clamp(240px, 45vw, 560px)',
            borderRadius: '50%',
            background: centerGlow,
            filter: 'blur(56px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <span className="px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] rounded-full
              dark:bg-d-highlight/20 bg-l-text/12
              dark:border-d-highlight/40 border-l-text/25 border
              dark:text-l-accent text-l-text">
              Applications Closing Soon
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-5 leading-[1.05]
            dark:text-white text-l-text">
            Ready to Build<br />
            <span style={{
              background: textGradient,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              the Future?
            </span>
          </h2>

          <p className="text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed
            dark:text-white/60 text-l-text/65 font-light">
            500 spots. 48 hours. One shot at AURORA 26.
            The clock is already ticking — reserve your place now.
          </p>

          {/* Primary CTA */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-12">
            <motion.a
              href="#"
              whileHover={{ scale: 1.03, boxShadow: '0 0 48px rgba(47,47,228,0.45)' }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-2.5 px-8 py-4 sm:py-4.5 rounded-2xl font-bold text-base
                dark:bg-d-highlight bg-l-text
                dark:text-white text-l-bg
                w-full sm:w-auto justify-center
                transition-all duration-300"
            >
              Apply Now — It's Free
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </motion.a>

            <motion.a
              href="#"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-7 py-4 rounded-2xl font-medium text-sm
                dark:bg-d-surface/50 bg-l-accent/25
                dark:border-d-accent/30 border-l-secondary/40 border
                dark:text-white text-l-text
                w-full sm:w-auto justify-center
                backdrop-blur-sm transition-all duration-300"
            >
              <MessageCircle size={15} strokeWidth={1.8} />
              Join Discord
            </motion.a>
          </div>

          {/* Small print */}
          <p className="text-xs dark:text-white/35 text-l-text/45">
            No credit card required &nbsp;·&nbsp; Teams welcome &nbsp;·&nbsp; Hybrid participation available
          </p>
        </motion.div>
      </div>
    </section>
  )
}
