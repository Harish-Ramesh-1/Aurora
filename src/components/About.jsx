import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Target, Globe, Users } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const highlights = [
  {
    icon: Target,
    label: 'Real-World Problem Solving',
    desc: 'Tackle challenges with measurable, deployable outcomes that go beyond the hackathon floor.',
  },
  {
    icon: Globe,
    label: 'SDG-Driven Innovation',
    desc: 'Every event is directly aligned with the UN Sustainable Development Goals.',
  },
  {
    icon: Users,
    label: 'Collaboration & Impact',
    desc: 'Build with diverse teams, guided by industry mentors and domain experts.',
  },
]

export default function About() {
  const { dark } = useTheme()
  const sectionRef = useRef(null)
  const textRef    = useRef(null)
  const textInView = useInView(textRef, { once: true, margin: '-80px' })

  // Slow parallax on orb
  const { scrollYProgress } = useScroll({
    target:  sectionRef,
    offset: ['start end', 'end start'],
  })
  const orbY = useTransform(scrollYProgress, [0, 1], ['-22px', '22px'])

  // ── Strict palette ────────────────────────────────────────────────
  const bg       = dark ? '#080616' : '#F7F8F0'
  const bgGlow   = dark ? 'rgba(22,46,147,0.10)' : 'rgba(156,213,255,0.05)'
  const heading  = dark ? '#FFFFFF' : '#355872'
  const subtext  = dark ? 'rgba(255,255,255,0.65)' : 'rgba(53,88,114,0.72)'
  const labelBg  = dark ? 'rgba(26,25,83,0.6)'   : 'rgba(156,213,255,0.12)'
  const labelBdr = dark ? 'rgba(22,46,147,0.45)'  : 'rgba(122,170,206,0.38)'
  const labelClr = dark ? 'rgba(156,213,255,0.9)' : '#355872'
  const cardBg   = dark ? 'rgba(26,25,83,0.45)'   : 'rgba(156,213,255,0.08)'
  const cardBdr  = dark ? 'rgba(22,46,147,0.28)'  : 'rgba(122,170,206,0.28)'
  const iconBg   = dark ? 'rgba(22,46,147,0.22)'  : 'rgba(156,213,255,0.18)'
  const iconBdr  = dark ? 'rgba(22,46,147,0.38)'  : 'rgba(122,170,206,0.32)'
  const iconClr  = dark ? '#9CD5FF' : '#355872'
  // Orb — dark: rich #162E93 core; light: pale #9CD5FF barely there
  const ring1    = dark ? 'rgba(47,47,228,0.38)'  : 'rgba(122,170,206,0.42)'
  const ring2    = dark ? 'rgba(22,46,147,0.52)'  : 'rgba(156,213,255,0.38)'
  const ring3    = dark ? 'rgba(22,46,147,0.22)'  : 'rgba(122,170,206,0.26)'
  const accentBar  = dark ? '#162E93'                : '#9CD5FF'

  // ── Animation variants ────────────────────────────────────────────
  const stagger = {
    hidden: {},
    show:   { transition: { staggerChildren: 0.13, delayChildren: 0.05 } },
  }
  const item = {
    hidden: { opacity: 0, y: 32 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ background: bg, transition: 'background 0.5s ease' }}
    >
      {/* Subtle radial tint */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 68% 48%, ${bgGlow} 0%, transparent 65%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── Left: Text ── */}
          <motion.div
            ref={textRef}
            variants={stagger}
            initial="hidden"
            animate={textInView ? 'show' : 'hidden'}
          >
            {/* Label */}
            <motion.div variants={item} className="mb-6">
              <span
                className="inline-flex items-center px-3.5 py-1 text-[11px] font-bold
                  uppercase tracking-[0.2em] rounded-full border"
                style={{ background: labelBg, borderColor: labelBdr, color: labelClr }}
              >
                Aurora 26
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={item}
              className="text-3xl sm:text-4xl lg:text-[52px] font-black tracking-tight
                leading-[1.08] mb-6"
              style={{ color: heading }}
            >
              Where Innovation<br />
              <span
                style={{
                  backgroundImage: dark
                    ? 'linear-gradient(90deg, #9CD5FF 0%, rgba(156,213,255,0.75) 100%)'
                    : 'linear-gradient(90deg, #162E93 0%, #355872 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  display: 'inline',
                }}
              >Meets Impact</span>
            </motion.h2>

            {/* Description */}
            <motion.div
              variants={item}
              className="mb-10"
              style={{
                maxWidth: '510px',
                paddingLeft: '16px',
                borderLeft: `2px solid ${accentBar}`,
              }}
            >
              <p
                className="text-base sm:text-[17px] leading-[1.8] mb-4"
                style={{ color: subtext }}
              >
                Aurora is a sustainability-driven innovation platform bringing together
                creators, thinkers, and builders to solve real-world challenges aligned
                with the Sustainable Development Goals (SDGs).
              </p>
              <p
                className="text-base sm:text-[17px] leading-[1.8]"
                style={{ color: subtext }}
              >
                Through a series of competitive and creative events, participants
                collaborate, ideate, and build solutions that drive meaningful change.
              </p>
            </motion.div>

            {/* Highlights */}
            <motion.div variants={stagger} className="flex flex-col gap-3">
              {highlights.map(({ icon: Icon, label, desc }) => (
                <motion.div
                  key={label}
                  variants={item}
                  className="flex items-start gap-4 p-4 sm:p-[18px] rounded-2xl border backdrop-blur-sm"
                  style={{ background: cardBg, borderColor: cardBdr }}
                >
                  <div
                    className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center border mt-0.5"
                    style={{ background: iconBg, borderColor: iconBdr }}
                  >
                    <Icon size={15} strokeWidth={1.8} style={{ color: iconClr }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-0.5" style={{ color: heading }}>
                      {label}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: subtext }}>
                      {desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>


          </motion.div>

          {/* ── Right: Globe ── */}
          <motion.div
            className="relative hidden lg:flex items-center justify-center
              min-h-[300px] lg:min-h-[480px] select-none"
            initial={{ opacity: 0 }}
            animate={textInView ? { opacity: 1 } : {}}
            transition={{ duration: 1.4, delay: 0.25 }}
            style={{ y: orbY }}
          >
            {/* Ambient bloom */}
            <div
              aria-hidden="true"
              className="absolute rounded-full pointer-events-none"
              style={{
                width:  'clamp(380px, 48vw, 580px)',
                height: 'clamp(380px, 48vw, 580px)',
                background: `radial-gradient(circle, ${
                  dark ? 'rgba(47,47,228,0.34)' : 'rgba(156,213,255,0.28)'
                } 0%, transparent 65%)`,
                filter: 'blur(52px)',
              }}
            />

            {/* Outer orbital ring — 3D tilted like a planet equator */}
            <motion.div
              className="absolute rounded-full pointer-events-none"
              style={{
                width:  'clamp(300px, 36vw, 440px)',
                height: 'clamp(300px, 36vw, 440px)',
                border: `1px solid ${ring1}`,
                rotateX: 73,
                transformPerspective: 900,
              }}
              animate={{ rotateZ: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            />

            {/* Mid orbital ring */}
            <motion.div
              className="absolute rounded-full pointer-events-none"
              style={{
                width:  'clamp(230px, 27vw, 340px)',
                height: 'clamp(230px, 27vw, 340px)',
                border: `1.5px solid ${ring2}`,
                rotateX: 69,
                transformPerspective: 900,
              }}
              animate={{ rotateZ: -360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            />

            {/* Meridian ring — vertical longitude arc */}
            <motion.div
              className="absolute rounded-full pointer-events-none"
              style={{
                width:  'clamp(195px, 22vw, 285px)',
                height: 'clamp(195px, 22vw, 285px)',
                border: `1px dashed ${ring3}`,
                rotateY: 78,
                transformPerspective: 900,
              }}
              animate={{ rotateZ: 360 }}
              transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
            />

            {/* Globe sphere */}
            <div
              className="absolute rounded-full"
              style={{
                width:  'clamp(150px, 17vw, 220px)',
                height: 'clamp(150px, 17vw, 220px)',
                background: dark
                  ? 'radial-gradient(circle at 34% 30%, rgba(47,47,228,0.85) 0%, rgba(22,46,147,1) 45%, #080616 92%)'
                  : 'radial-gradient(circle at 34% 30%, rgba(215,238,255,1) 0%, rgba(156,213,255,0.95) 42%, rgba(122,170,206,0.85) 75%, rgba(53,88,114,0.75) 100%)',
                boxShadow: dark
                  ? '0 0 70px rgba(47,47,228,0.65), 0 0 35px rgba(47,47,228,0.35), inset 0 0 24px rgba(47,47,228,0.25)'
                  : '0 0 50px rgba(122,170,206,0.55), 0 0 22px rgba(156,213,255,0.35)',
              }}
            />

            {/* Specular highlight */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width:  'clamp(150px, 17vw, 220px)',
                height: 'clamp(150px, 17vw, 220px)',
                background: 'radial-gradient(circle at 29% 25%, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.10) 32%, transparent 60%)',
              }}
            />

            {/* Aurora shimmer rotating over sphere surface */}
            <motion.div
              className="absolute rounded-full pointer-events-none"
              style={{
                width:  'clamp(150px, 17vw, 220px)',
                height: 'clamp(150px, 17vw, 220px)',
                borderRadius: '50%',
                background: dark
                  ? 'conic-gradient(from 0deg, transparent 0%, rgba(47,47,228,0.22) 22%, transparent 44%, rgba(22,46,147,0.16) 70%, transparent 100%)'
                  : 'conic-gradient(from 0deg, transparent 0%, rgba(156,213,255,0.30) 22%, transparent 44%, rgba(122,170,206,0.20) 70%, transparent 100%)',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            />

            {/* SDG location pins on globe surface */}
            {[
              { x: -30, y: -42, size: 6,  bright: false, delay: 0.0 },
              { x:  44, y: -16, size: 6,  bright: false, delay: 0.7 },
              { x:  22, y:  36, size: 6,  bright: false, delay: 1.3 },
              { x: -40, y:  24, size: 6,  bright: false, delay: 0.4 },
              { x:   6, y:  -6, size: 11, bright: true,  delay: 0.9 },
            ].map(({ x, y, size, bright, delay }, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full z-10"
                style={{
                  width: size,
                  height: size,
                  top:  `calc(50% + ${y}px)`,
                  left: `calc(50% + ${x}px)`,
                  transform: 'translate(-50%, -50%)',
                  background: dark
                    ? (bright ? '#ffffff' : '#9CD5FF')
                    : (bright ? '#355872' : '#7AAACE'),
                  boxShadow: dark
                    ? bright
                      ? '0 0 20px rgba(255,255,255,0.95), 0 0 8px rgba(255,255,255,0.70)'
                      : '0 0 12px rgba(156,213,255,0.90)'
                    : bright
                      ? '0 0 14px rgba(53,88,114,0.75)'
                      : '0 0 10px rgba(122,170,206,0.75)',
                }}
                animate={{ opacity: [0.65, 1, 0.65], scale: [1, 1.40, 1] }}
                transition={{ duration: 2.5 + i * 0.5, delay, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}

            {/* Satellite — outer ring, clockwise */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                width:  'clamp(300px, 36vw, 440px)',
                height: 'clamp(300px, 36vw, 440px)',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  width: 11, height: 11,
                  top: -5, left: '50%', marginLeft: -5,
                  background: dark ? '#2F2FE4' : '#355872',
                  boxShadow: dark
                    ? '0 0 22px rgba(47,47,228,1), 0 0 8px rgba(255,255,255,0.65)'
                    : '0 0 16px rgba(53,88,114,0.85)',
                }}
              />
            </motion.div>

            {/* Satellite — mid ring, counter-clockwise */}
            <motion.div
              className="absolute pointer-events-none"
              style={{
                width:  'clamp(230px, 27vw, 340px)',
                height: 'clamp(230px, 27vw, 340px)',
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  width: 8, height: 8,
                  top: -4, left: '50%', marginLeft: -4,
                  background: dark ? '#9CD5FF' : '#7AAACE',
                  boxShadow: dark
                    ? '0 0 16px rgba(156,213,255,0.95)'
                    : '0 0 12px rgba(122,170,206,0.85)',
                }}
              />
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}
