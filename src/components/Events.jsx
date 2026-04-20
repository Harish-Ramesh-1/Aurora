import { useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Code2, Lightbulb, Mic2, Palette, ArrowRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

// Images served from /public — no imports needed
const hackathonImg = '/hackathon.jpg'
const ideaImg      = '/idea-pitching.jpg'
const debateImg    = '/debate.jpg'
const posterImg    = '/poster-making.jpg'

const events = [
  {
    icon:          Code2,
    title:         'GreenStack : Buildathon',
    tag:           '12 hrs',
    img:           hackathonImg,
    desc:          'Build tech solutions to sustainability challenges across 8 SDG-aligned tracks.',
    price:         '₹99',
    priceNote:     'starting',
    route:         '/events/buildathon',
    bannerDark:    'linear-gradient(135deg, #0d0b36 0%, #162E93 55%, #2F2FE4 100%)',
    bannerLight:   'linear-gradient(135deg, #c8e6ff 0%, #9CD5FF 55%, #7AAACE 100%)',
    orb1Dark:      'rgba(47,47,228,0.55)',
    orb2Dark:      'rgba(22,46,147,0.40)',
    orb1Light:     'rgba(122,170,206,0.55)',
    orb2Light:     'rgba(156,213,255,0.45)',
    spotlightDark: 'rgba(47,47,228,0.18)',
    spotlightLight:'rgba(122,170,206,0.14)',
    ctaDark:       'linear-gradient(135deg,#2F2FE4 0%,#162E93 100%)',
    lineDark:      'rgba(47,47,228,0.70)',
    lineLight:     'rgba(122,170,206,0.65)',
  },
  {
    icon:          Lightbulb,
    title:         'Idea Pitching',
    tag:           'Team of 1–3',
    img:           ideaImg,
    desc:          'Present your green idea to industry experts and compete for impact funding.',
    price:         '₹69',
    priceNote:     'per person',
    route:         '/events/idea-pitching',
    bannerDark:    'linear-gradient(135deg, #0d0b36 0%, #1A1953 50%, #162E93 100%)',
    bannerLight:   'linear-gradient(135deg, #d6eeff 0%, #b8dcff 55%, #9CD5FF 100%)',
    orb1Dark:      'rgba(22,46,147,0.60)',
    orb2Dark:      'rgba(47,47,228,0.35)',
    orb1Light:     'rgba(156,213,255,0.65)',
    orb2Light:     'rgba(122,170,206,0.40)',
    spotlightDark: 'rgba(22,46,147,0.22)',
    spotlightLight:'rgba(156,213,255,0.18)',
    ctaDark:       'linear-gradient(135deg,#162E93 0%,#1A1953 100%)',
    lineDark:      'rgba(22,46,147,0.65)',
    lineLight:     'rgba(156,213,255,0.65)',
  },
  {
    icon:          Mic2,
    title:         'Debate',
    tag:           'Individual',
    img:           debateImg,
    desc:          'Argue pressing environmental and climate-policy questions before a live jury.',
    price:         '₹49',
    priceNote:     'per person',
    route:         '/events/debate',
    bannerDark:    'linear-gradient(135deg, #06041a 0%, #1A1953 50%, #162E93 100%)',
    bannerLight:   'linear-gradient(135deg, #b8cfe0 0%, #9ab8cc 55%, #7AAACE 100%)',
    orb1Dark:      'rgba(26,25,83,0.90)',
    orb2Dark:      'rgba(22,46,147,0.50)',
    orb1Light:     'rgba(122,170,206,0.60)',
    orb2Light:     'rgba(156,213,255,0.35)',
    spotlightDark: 'rgba(26,25,83,0.45)',
    spotlightLight:'rgba(122,170,206,0.15)',
    ctaDark:       'linear-gradient(135deg,#1A1953 0%,#162E93 100%)',
    lineDark:      'rgba(26,25,83,0.90)',
    lineLight:     'rgba(122,170,206,0.60)',
  },
  {
    icon:          Palette,
    title:         'Poster Making',
    tag:           'Individual',
    img:           posterImg,
    desc:          'Visualise your vision for a sustainable future through impactful design.',
    price:         '₹49',
    priceNote:     'per person',
    route:         '/events/poster-making',
    bannerDark:    'linear-gradient(135deg, #0d0b36 0%, #162E93 45%, #2F2FE4 100%)',
    bannerLight:   'linear-gradient(135deg, #cce8ff 0%, #a8d8f8 55%, #7AAACE 100%)',
    orb1Dark:      'rgba(47,47,228,0.50)',
    orb2Dark:      'rgba(22,46,147,0.45)',
    orb1Light:     'rgba(156,213,255,0.60)',
    orb2Light:     'rgba(122,170,206,0.50)',
    spotlightDark: 'rgba(47,47,228,0.14)',
    spotlightLight:'rgba(156,213,255,0.22)',
    ctaDark:       'linear-gradient(135deg,#2F2FE4 0%,#162E93 100%)',
    lineDark:      'rgba(47,47,228,0.60)',
    lineLight:     'rgba(156,213,255,0.70)',
  },
]

const SPRING = { type: 'spring', stiffness: 160, damping: 28, mass: 0.7 }

function EventCard({ event, index }) {
  const cardRef      = useRef(null)
  const spotlightRef = useRef(null)
  const scrollingRef = useRef(false)
  const { dark }     = useTheme()
  const navigate     = useNavigate()

  const imgScale    = useMotionValue(1)
  const smoothScale = useSpring(imgScale, { stiffness: 140, damping: 22, mass: 0.6 })

  const {
    icon: Icon, title, tag, img, desc, price, priceNote, route,
    bannerDark, bannerLight,
    spotlightDark, spotlightLight, ctaDark,
  } = event

  const spotlight = dark ? spotlightDark : spotlightLight
  const banner    = dark ? bannerDark    : bannerLight

  // Disable spotlight during scroll — avoids DOM writes in scroll frames
  useEffect(() => {
    let timer
    const onScroll = () => {
      scrollingRef.current = true
      clearTimeout(timer)
      timer = setTimeout(() => { scrollingRef.current = false }, 150)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(timer) }
  }, [])

  const handleMouseMove = useCallback((e) => {
    if (scrollingRef.current || !spotlightRef.current) return
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top)  / rect.height) * 100
    spotlightRef.current.style.background =
      `radial-gradient(circle at ${x}% ${y}%, ${spotlight}, transparent 55%)`
  }, [spotlight])

  // All hover effects via DOM refs — zero React re-renders
  const handleMouseEnter = useCallback(() => {
    imgScale.set(1.07)
    if (spotlightRef.current) spotlightRef.current.style.opacity = '0.7'
  }, [imgScale])

  const handleMouseLeave = useCallback(() => {
    imgScale.set(1)
    if (spotlightRef.current) spotlightRef.current.style.opacity = '0'
  }, [imgScale])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
      whileHover="hovered"
      variants={{
        hovered: {
          borderColor: dark ? 'rgba(47,47,228,0.45)' : 'rgba(122,170,206,0.55)',
          boxShadow: dark
            ? '0 28px 64px rgba(8,6,22,0.70), 0 0 0 1px rgba(47,47,228,0.14)'
            : '0 18px 48px rgba(53,88,114,0.20), 0 0 0 1px rgba(122,170,206,0.28)',
          transition: { duration: 0.3, ease: 'easeOut' },
        }
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-2xl overflow-hidden flex flex-col"
      style={{
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: dark ? 'rgba(22,46,147,0.22)' : 'rgba(122,170,206,0.28)',
        boxShadow: dark ? '0 4px 24px rgba(8,6,22,0.40)' : '0 2px 16px rgba(53,88,114,0.08)',
        background: dark ? '#0e0c2a' : '#ffffff',
        willChange: 'transform, opacity',
      }}
    >
      {/* ── Banner ── */}
      <div className="relative w-full overflow-hidden" style={{ height: 210, flexShrink: 0 }}>

        {/* Photo — full opacity, cover */}
        {img
          ? <motion.img
              src={img} alt={title}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ scale: smoothScale, willChange: 'transform' }}
            />
          : <div className="absolute inset-0" style={{ background: banner }} />
        }

        {/* Scrim — stronger at bottom for text legibility */}
        <div className="absolute inset-0"
          style={{
            background: img
              ? 'linear-gradient(to bottom, rgba(8,6,22,0.18) 0%, rgba(8,6,22,0.72) 100%)'
              : 'linear-gradient(180deg, rgba(8,6,22,0.10) 0%, rgba(8,6,22,0.60) 100%)',
          }}
        />

        {/* Spotlight — opacity via DOM ref, zero React re-renders */}
        <div
          ref={spotlightRef}
          className="absolute inset-0 pointer-events-none"
          style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
        />

        {/* Tag chip — top right */}
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
          style={{
            background: 'rgba(8,6,22,0.70)',
            border: '1px solid rgba(255,255,255,0.16)',
            color: 'rgba(255,255,255,0.88)',
          }}
        >
          {tag}
        </div>

        {/* Bottom: icon + title overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-5 pb-4 flex items-end gap-3">
          <motion.div
            variants={{ hovered: { scale: 1.12, rotate: 3 } }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
            style={{
              background: 'rgba(8,6,22,0.72)',
              border: '1px solid rgba(255,255,255,0.18)',
              boxShadow: '0 4px 16px rgba(8,6,22,0.40)',
            }}
          >
            <Icon size={20} strokeWidth={1.7} style={{ color: '#9CD5FF' }} />
          </motion.div>
          <h3 className="text-[20px] font-black leading-tight text-white drop-shadow-md">
            {title}
          </h3>
        </div>
      </div>

      {/* ── Card body ── */}
      <div className="flex flex-col gap-4 p-5 sm:p-6 flex-1">

        {/* Description */}
        <p className="text-[13.5px] leading-relaxed"
          style={{ color: dark ? 'rgba(255,255,255,0.56)' : 'rgba(53,88,114,0.68)' }}>
          {desc}
        </p>

        {/* Divider */}
        <div className="h-px w-full"
          style={{ background: dark ? 'rgba(22,46,147,0.22)' : 'rgba(122,170,206,0.22)' }} />

        {/* Price + CTA row */}
        <div className="mt-auto flex items-center gap-3">
          {/* Price */}
          <div className="flex flex-col leading-tight">
            <span className="text-[22px] font-black"
              style={{
                color: dark ? '#9CD5FF' : '#355872',
                textShadow: dark ? '0 0 20px rgba(156,213,255,0.40)' : 'none',
              }}>
              {price}
            </span>
            <span className="text-[10.5px] font-medium -mt-0.5"
              style={{ color: dark ? 'rgba(255,255,255,0.35)' : 'rgba(53,88,114,0.46)' }}>
              {priceNote}
            </span>
          </div>

          {/* CTA */}
          <motion.button
            variants={{
              hovered: {
                scale: 1.03,
                boxShadow: dark ? '0 0 28px rgba(47,47,228,0.50)' : '0 6px 20px rgba(53,88,114,0.30)',
              }
            }}
            transition={SPRING}
            onClick={() => route && navigate(route)}
            className="ml-auto flex items-center gap-2 px-5 py-[10px]
              rounded-xl text-[13px] font-semibold text-white"
            style={{
              background: dark ? ctaDark : '#355872',
              cursor: route ? 'pointer' : 'default',
              boxShadow: 'none',
            }}
          >
            View Details
            <motion.span
              variants={{ hovered: { x: 3 } }}
              transition={{ duration: 0.2 }}
              className="flex items-center"
            >
              <ArrowRight size={13} strokeWidth={2.5} />
            </motion.span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Events() {
  const { dark }  = useTheme()

  const bg = dark ? '#080616' : '#F7F8F0'

  return (
    <section
      id="events"
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ background: bg, transition: 'background 0.5s ease' }}
    >
      {/* Ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: dark
            ? 'radial-gradient(ellipse 72% 52% at 50% 42%, rgba(22,46,147,0.13) 0%, transparent 70%)'
            : 'radial-gradient(ellipse 62% 42% at 50% 32%, rgba(156,213,255,0.11) 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">

        {/* Heading block */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14 sm:mb-16"
        >
          {/* Label pill */}
          <div className="flex justify-center mb-5">
            <div
              className="inline-flex items-center gap-2 px-4 py-[7px] rounded-full
                text-[11px] font-semibold tracking-widest uppercase"
              style={{
                background: dark ? 'rgba(22,46,147,0.18)' : 'rgba(156,213,255,0.18)',
                border: `1px solid ${dark ? 'rgba(22,46,147,0.35)' : 'rgba(122,170,206,0.35)'}`,
                color: dark ? 'rgba(156,213,255,0.85)' : '#355872',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: dark ? '#162E93' : '#9CD5FF',
                  boxShadow: dark ? '0 0 8px rgba(22,46,147,0.8)' : 'none',
                }}
              />
              Events
            </div>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight mb-4 leading-tight"
            style={{ color: dark ? '#ffffff' : '#355872' }}
          >
            Explore Events
          </h2>
          <p
            className="text-[15px] sm:text-base max-w-xl mx-auto leading-relaxed"
            style={{ color: dark ? 'rgba(255,255,255,0.54)' : 'rgba(53,88,114,0.64)' }}
          >
            Choose your path. Build, pitch, debate, or create — all aligned with sustainability.
          </p>
        </motion.div>

        {/* Cards — 2×2 grid on md+, 1 col on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {events.map((event, i) => (
            <EventCard key={event.title} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
