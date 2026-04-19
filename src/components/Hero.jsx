import { useState, useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import RegisterModal from './RegisterModal'

/* ── Stagger container ─────────────────────────────────────────── */
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.18 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  show: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

// Heading variant — NO filter blur, because filter on an ancestor
// creates a webkit compositing layer that breaks background-clip:text
const fadeUpHeading = {
  hidden: { opacity: 0, y: 44 },
  show: {
    opacity: 1, y: 0,
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
  },
}

/* ── Floating particle ─────────────────────────────────────────── */
function Particle({ top, left, right, size, color, delay }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ top, left, right, width: size, height: size, background: color }}
      animate={{ y: [0, -20, -7, 0], x: [0, 5, -4, 0], opacity: [0.3, 0.65, 0.4, 0.3], scale: [1, 1.2, 1.05, 1] }}
      transition={{ duration: 8 + delay * 1.4, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

/* ── Main Hero ─────────────────────────────────────────────────── */
export default function Hero() {
  const { dark } = useTheme()
  const [registerOpen, setRegisterOpen] = useState(false)

  // Mouse parallax drivers
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springCfg = { stiffness: 38, damping: 28, mass: 1 }
  const x = useSpring(rawX, springCfg)
  const y = useSpring(rawY, springCfg)

  const b1x = useTransform(x, v => v * -0.022)
  const b1y = useTransform(y, v => v * -0.022)
  const b2x = useTransform(x, v => v *  0.016)
  const b2y = useTransform(y, v => v *  0.016)
  const b3x = useTransform(x, v => v * -0.01)
  const b3y = useTransform(y, v => v *  0.01)
  const hx  = useTransform(x, v => v *  0.005)
  const hy  = useTransform(y, v => v *  0.005)

  useEffect(() => {
    const fn = (e) => {
      rawX.set(e.clientX - window.innerWidth  / 2)
      rawY.set(e.clientY - window.innerHeight / 2)
    }
    window.addEventListener('mousemove', fn, { passive: true })
    return () => window.removeEventListener('mousemove', fn)
  }, [rawX, rawY])

  // ── Theme-aware colours ─────────────────────────────────────────
  const bg         = dark ? '#080616' : '#F7F8F0'
  // Dark: palette only — #162E93/#1A1953, NO #2F2FE4 in bg gradients
  // Light: #9CD5FF/#7AAACE at 5–8% opacity only
  const blobA      = dark ? 'rgba(22,46,147,0.42)'  : 'rgba(156,213,255,0.07)'
  const blobB      = dark ? 'rgba(22,46,147,0.32)'  : 'rgba(122,170,206,0.06)'
  const blobC      = dark ? 'rgba(26,25,83,0.52)'   : 'rgba(156,213,255,0.05)'
  const blobD      = dark ? 'rgba(22,46,147,0.18)'  : 'rgba(122,170,206,0.04)'
  const centerGlow = dark ? 'rgba(22,46,147,0.18)'  : 'rgba(156,213,255,0.07)'
  const gridColor  = dark ? 'rgba(22,46,147,0.35)'  : 'rgba(53,88,114,0.22)'

  const particles = dark ? [
    { top: '17%', left:  '11%', right: undefined, size: 3, color: 'rgba(47,47,228,0.75)',  delay: 0    },
    { top: '28%', left:  undefined, right: '16%', size: 4, color: 'rgba(47,47,228,0.5)',   delay: 1.2  },
    { top: '64%', left:  '21%', right: undefined, size: 2, color: 'rgba(22,46,147,0.8)',   delay: 0.6  },
    { top: '54%', left:  undefined, right: '24%', size: 3, color: 'rgba(47,47,228,0.55)',  delay: 2.1  },
    { top: '20%', left:  '57%', right: undefined, size: 2, color: 'rgba(47,47,228,0.45)',  delay: 3.0  },
    { top: '70%', left:  undefined, right: '11%', size: 3, color: 'rgba(22,46,147,0.5)',   delay: 0.9  },
    { top: '41%', left:  '5%',  right: undefined, size: 2, color: 'rgba(47,47,228,0.6)',   delay: 2.5  },
  ] : [
    // Light mode: very low opacity — barely visible accent dots
    { top: '18%', left:  '10%', right: undefined, size: 3, color: 'rgba(122,170,206,0.18)', delay: 0    },
    { top: '30%', left:  undefined, right: '15%', size: 3, color: 'rgba(53,88,114,0.14)',   delay: 1.2  },
    { top: '65%', left:  '20%', right: undefined, size: 2, color: 'rgba(122,170,206,0.16)', delay: 0.6  },
    { top: '55%', left:  undefined, right: '22%', size: 2, color: 'rgba(53,88,114,0.12)',   delay: 2.1  },
    { top: '22%', left:  '56%', right: undefined, size: 2, color: 'rgba(156,213,255,0.14)', delay: 3.0  },
    { top: '72%', left:  undefined, right: '10%', size: 3, color: 'rgba(122,170,206,0.13)', delay: 0.9  },
  ]

  const labelColor   = dark ? 'rgba(255,255,255,0.7)'  : 'rgba(53,88,114,0.85)'
  const accentText   = dark ? '#9CD5FF'  : '#162E93'
  const subColor     = dark ? 'rgba(255,255,255,0.52)' : 'rgba(53,88,114,0.65)'
  const dateColor    = dark ? 'rgba(255,255,255,0.28)' : 'rgba(53,88,114,0.4)'
  const headingLine1 = dark ? '#ffffff'  : '#080616'
  const headingLine3 = dark ? 'rgba(255,255,255,0.88)' : 'rgba(8,6,22,0.78)'
  const h2gradient   = dark
    ? 'linear-gradient(120deg, #ffffff 0%, #9CD5FF 35%, #2F2FE4 75%, #162E93 100%)'
    : 'linear-gradient(120deg, #162E93 0%, #2F2FE4 40%, #355872 100%)'
  const badgeBg      = dark ? 'rgba(26,25,83,0.45)'  : 'rgba(156,213,255,0.22)'
  const badgeBorder  = dark ? 'rgba(47,47,228,0.3)'  : 'rgba(122,170,206,0.45)'
  const secBtnBg     = dark ? 'rgba(26,25,83,0.3)'   : 'rgba(156,213,255,0.2)'
  const secBtnBdr    = dark ? 'rgba(47,47,228,0.3)'  : 'rgba(122,170,206,0.45)'
  const secBtnColor  = dark ? 'rgba(255,255,255,0.78)' : '#355872'
  return (
    <>
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-[62px]"
      style={{ background: bg, transition: 'background 0.5s ease' }}
    >
      {/* ── Aurora background layers ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">

        {/* Blob A — top-left */}
        <motion.div
          className="absolute animate-aurora-drift"
          style={{
            top: '-18%', left: '-14%',
            width: 'clamp(300px, 60vw, 800px)', height: 'clamp(300px, 60vw, 800px)',
            borderRadius: '63% 37% 72% 28% / 55% 62% 38% 45%',
            background: `radial-gradient(circle at 40% 40%, ${blobA} 0%, transparent 68%)`,
            filter: 'blur(38px)',
            translateX: b1x, translateY: b1y,
            transition: 'background 0.5s ease',
          }}
        />

        {/* Blob B — bottom-right */}
        <motion.div
          className="absolute animate-aurora-drift-2"
          style={{
            bottom: '-16%', right: '-12%',
            width: 'clamp(260px, 50vw, 660px)', height: 'clamp(260px, 50vw, 660px)',
            borderRadius: '42% 58% 34% 66% / 58% 44% 56% 42%',
            background: `radial-gradient(circle at 60% 55%, ${blobB} 0%, transparent 68%)`,
            filter: 'blur(46px)',
            translateX: b2x, translateY: b2y,
            transition: 'background 0.5s ease',
          }}
        />

        {/* Blob C — mid-right */}
        <motion.div
          className="absolute animate-aurora-drift-3"
          style={{
            top: '15%', right: '-6%',
            width: 'clamp(180px, 36vw, 480px)', height: 'clamp(180px, 36vw, 480px)',
            borderRadius: '50% 50% 38% 62% / 62% 38% 62% 38%',
            background: `radial-gradient(circle, ${blobC} 0%, transparent 70%)`,
            filter: 'blur(54px)',
            translateX: b3x, translateY: b3y,
            transition: 'background 0.5s ease',
          }}
        />

        {/* Blob D — bottom-left */}
        <motion.div
          className="absolute animate-aurora-drift-4"
          style={{
            bottom: '6%', left: '6%',
            width: 'clamp(140px, 26vw, 360px)', height: 'clamp(140px, 26vw, 360px)',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${blobD} 0%, transparent 70%)`,
            filter: 'blur(42px)',
            transition: 'background 0.5s ease',
          }}
        />

        {/* Center radial glow behind heading */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-aurora-pulse"
          style={{
            width: 'clamp(320px, 62vw, 840px)', height: 'clamp(180px, 34vw, 460px)',
            borderRadius: '50%',
            background: `radial-gradient(ellipse, ${centerGlow} 0%, transparent 70%)`,
            filter: 'blur(22px)',
            transition: 'background 0.5s ease',
          }}
        />

        {/* Scan line */}
        <div
          className="absolute left-0 right-0 h-px animate-scan-line opacity-[0.035]"
          style={{ background: `linear-gradient(90deg, transparent 0%, ${dark ? '#2F2FE4' : '#7AAACE'} 50%, transparent 100%)` }}
        />

        {/* Subtle grid */}
        <div
          className="absolute inset-0"
          style={{
            opacity: dark ? 0.025 : 0.04,
            backgroundImage: `linear-gradient(${gridColor} 1px, transparent 1px), linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            transition: 'opacity 0.5s ease',
          }}
        />
      </div>

      {/* Floating particles */}
      {particles.map((p, i) => <Particle key={i} {...p} />)}

      {/* ── Content ── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center max-w-[880px] mx-auto px-4 sm:px-6"
      >

        {/* Badge */}
        <motion.div variants={fadeUp} className="flex justify-center mb-7 sm:mb-9">
          <div
            className="inline-flex items-center gap-2.5 px-4 py-[7px] rounded-full border backdrop-blur-md"
            style={{ background: badgeBg, borderColor: badgeBorder, transition: 'all 0.5s ease' }}
          >
            <Sparkles size={12} strokeWidth={1.8} style={{ color: accentText }} />
            <span
              className="text-xs sm:text-[13px] font-semibold tracking-[0.1em] uppercase"
              style={{ color: labelColor }}
            >
              Aurora 26 Presents
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: '#2F2FE4' }}
            />
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.div variants={fadeUpHeading} style={{ translateX: hx, translateY: hy }}>
          <h1 className="font-black tracking-[-0.03em] leading-[0.9] text-[clamp(50px,10vw,106px)]">
            <span className="block" style={{ color: headingLine1 }}>Build.</span>
            <span
              className="block"
              style={{
                backgroundImage: h2gradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Innovate.
            </span>
            <span className="block" style={{ color: headingLine3 }}>Sustain.</span>
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.p
          variants={fadeUp}
          className="mt-6 sm:mt-8 text-[clamp(15px,2.1vw,19px)] leading-[1.7] font-light
            max-w-[580px] mx-auto"
          style={{ color: subColor }}
        >
          A multi-event experience built around
          <span className="font-medium" style={{ color: accentText }}> Sustainable Development Goals (SDGs)</span>
          {' '}— 4 events across 2 days, designed to push the limits of what you can build.
        </motion.p>

        {/* Date / venue pill */}
        <motion.div variants={fadeUp} className="flex justify-center mt-5 mb-9 sm:mb-11">
          <div
            className="inline-flex flex-col items-center gap-2.5 px-6 py-4 rounded-2xl border"
            style={{
              background: dark ? 'rgba(26,25,83,0.3)' : 'rgba(156,213,255,0.1)',
              borderColor: dark ? 'rgba(47,47,228,0.22)' : 'rgba(122,170,206,0.35)',
              backdropFilter: 'blur(12px)',
            }}
          >
            {/* Date + stats row */}
            <div className="flex items-center gap-3 sm:gap-4">
              {[
                { value: 'April 29–30', label: '2026' },
                { value: '4',           label: 'Events' },
                { value: '48',          label: 'Hours' },
              ].map(({ value, label }, i) => (
                <div key={label} className="flex items-center gap-3 sm:gap-4">
                  {i > 0 && (
                    <span
                      className="w-px h-6 rounded-full"
                      style={{ background: dark ? 'rgba(255,255,255,0.1)' : 'rgba(53,88,114,0.15)' }}
                    />
                  )}
                  <div className="flex flex-col items-center leading-tight">
                    <span
                      className="text-sm sm:text-[15px] font-bold tracking-tight"
                      style={{ color: dark ? '#ffffff' : '#355872' }}
                    >
                      {value}
                    </span>
                    <span
                      className="text-[10px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: dateColor }}
                    >
                      {label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div
              className="w-full h-px rounded-full"
              style={{ background: dark ? 'rgba(47,47,228,0.18)' : 'rgba(122,170,206,0.25)' }}
            />

            {/* Venue row */}
            <div className="flex items-center gap-1.5">
              <span
                className="text-[10px] font-bold uppercase tracking-[0.18em]"
                style={{ color: accentText }}
              >
                Venue
              </span>
              <span
                className="w-1 h-1 rounded-full"
                style={{ background: accentText, opacity: 0.5 }}
              />
              <span
                className="text-[11px] sm:text-xs font-medium tracking-wide"
                style={{ color: dark ? 'rgba(255,255,255,0.65)' : 'rgba(53,88,114,0.75)' }}
              >
                Lovely Professional University, Punjab
              </span>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center"
        >
          {/* Primary */}
          <motion.button
            onClick={() => setRegisterOpen(true)}
            whileHover={{ scale: 1.04 }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = dark ? '0 0 52px rgba(47,47,228,0.6), 0 0 18px rgba(47,47,228,0.35)' : '0 6px 28px rgba(53,88,114,0.38)' }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = dark ? '0 0 26px rgba(47,47,228,0.32)' : '0 4px 20px rgba(53,88,114,0.22)' }}
            whileTap={{ scale: 0.963 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="group relative flex items-center justify-center gap-2
              px-8 py-4 sm:py-[14px] rounded-2xl font-bold text-[15px] text-white overflow-hidden"
            style={{
              background: dark
                ? 'linear-gradient(135deg, #2F2FE4 0%, #162E93 100%)'
                : '#355872',
              boxShadow: dark
                ? '0 0 26px rgba(47,47,228,0.32)'
                : '0 4px 20px rgba(53,88,114,0.22)',
            }}
          >
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.09) 0%, transparent 60%)' }}
            />
            <span className="relative z-10">Register Now</span>
            <ArrowRight
              size={15} strokeWidth={2.5}
              className="relative z-10 group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </motion.button>

          {/* Secondary */}
          <motion.button
            onClick={() => document.querySelector('#events')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.973 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="group flex items-center justify-center gap-2
              px-8 py-4 sm:py-[14px] rounded-2xl font-semibold text-[15px] border
              backdrop-blur-sm transition-all duration-300"
            style={{
              background: secBtnBg,
              borderColor: secBtnBdr,
              color: secBtnColor,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = dark ? 'rgba(26,25,83,0.5)' : 'rgba(156,213,255,0.32)'
              e.currentTarget.style.borderColor = dark ? 'rgba(47,47,228,0.55)' : 'rgba(53,88,114,0.5)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = secBtnBg
              e.currentTarget.style.borderColor = secBtnBdr
            }}
          >
            Explore Events
            <ChevronDown
              size={15} strokeWidth={2}
              className="group-hover:translate-y-0.5 transition-transform duration-200"
            />
          </motion.button>
        </motion.div>
      </motion.div>


    </section>
    <RegisterModal open={registerOpen} onClose={() => setRegisterOpen(false)} />
    </>
  )
}
