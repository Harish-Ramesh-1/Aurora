import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { X, Zap, ArrowRight, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import RegisterModal from './RegisterModal'

const navLinks = [
  { label: 'About',    href: '#about'    },
  { label: 'Events',   href: '#events'   },
  { label: 'Tracks',   href: '#tracks'   },
  { label: 'Timeline', href: '#timeline' },
  { label: 'FAQ',      href: '#faq'      },
]

const SPRING = { type: 'spring', stiffness: 160, damping: 28, mass: 0.7 }

/* ── Theme Toggle ─────────────────────────────────────────────── */
function ThemeToggle({ dark, toggle }) {
  return (
    <motion.button
      onClick={toggle}
      aria-label="Toggle theme"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.88 }}
      className="relative w-9 h-9 flex items-center justify-center rounded-xl border
        transition-all duration-300
        dark:bg-white/5 bg-black/6
        dark:border-white/10 border-black/10
        dark:hover:bg-white/10 hover:bg-black/10"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? 'moon' : 'sun'}
          initial={{ opacity: 0, rotate: -60, scale: 0.4 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 60, scale: 0.4 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="flex items-center justify-center"
        >
          {dark
            ? <Moon size={15} strokeWidth={1.8} style={{ color: 'rgba(255,255,255,0.75)' }} />
            : <Sun  size={16} strokeWidth={1.8} style={{ color: 'rgba(53,88,114,0.85)'  }} />
          }
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

/* ── Nav Link – animated underline ──────────────────────────── */
function NavLink({ label, onClick, dark: isDark }) {
  const [hovered, setHovered] = useState(false)
  return (
    <li>
      <button
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative px-0.5 py-2 text-sm font-medium transition-colors duration-200"
        style={{ color: isDark ? (hovered ? '#ffffff' : 'rgba(255,255,255,0.6)') : (hovered ? '#355872' : 'rgba(53,88,114,0.6)') }}
      >
        {label}
        <motion.span
          className="absolute bottom-0.5 left-0 h-px w-full rounded-full"
          style={{ background: isDark ? '#2F2FE4' : '#355872' }}
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: hovered ? 1 : 0 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        />
      </button>
    </li>
  )
}

/* ── Main Navbar ─────────────────────────────────────────────── */
export default function Navbar() {
  const [rawScroll, setRawScroll]     = useState(0)
  const [menuOpen, setMenuOpen]       = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)
  const { dark, toggle }              = useTheme()
  const { scrollY }               = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setRawScroll(Math.min(1, y / 100)))

  const scrolled = rawScroll > 0.35

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    const fn = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])

  const handleNav = (href) => {
    setMenuOpen(false)
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }, 80)
  }

  // ── Liquid glass palette ─────────────────────────────────────
  const glassBg = dark
    ? 'rgba(12, 10, 28, 0.45)'
    : 'rgba(255, 255, 255, 0.35)'
  const glassBgScrolled = dark
    ? 'rgba(10, 8, 24, 0.62)'
    : 'rgba(255, 255, 255, 0.55)'
  const specularTop = dark
    ? 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 50%, transparent 100%)'
    : 'linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.18) 50%, transparent 100%)'
  const rimLight = dark
    ? '0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(0,0,0,0.25)'
    : '0 0 0 1px rgba(255,255,255,0.9), inset 0 1px 0 rgba(255,255,255,1), inset 0 -1px 0 rgba(0,0,0,0.06)'
  const shadowScrolled = dark
    ? `0 16px 56px rgba(4,3,14,0.72), 0 4px 16px rgba(4,3,14,0.45), ${rimLight}, 0 0 0 0.5px rgba(47,47,228,0.22)`
    : `0 12px 40px rgba(53,88,114,0.18), 0 4px 12px rgba(53,88,114,0.10), ${rimLight}`
  const shadowTop = dark
    ? rimLight
    : `0 1px 0 rgba(255,255,255,0.9), inset 0 1px 0 rgba(255,255,255,1)`

  return (
    <>
      {/* ── Centered pill — only as wide as its content ── */}
      <motion.div
        className="fixed top-0 left-1/2 z-50"
        style={{ x: '-50%' }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={scrolled ? { paddingTop: 10 } : { paddingTop: 8 }}
          transition={SPRING}
        >
          <motion.header
            animate={scrolled
              ? { borderRadius: 22, boxShadow: shadowScrolled }
              : { borderRadius: 22, boxShadow: shadowTop   }
            }
            transition={SPRING}
            style={{
              position: 'relative',
              overflow: 'hidden',
              backgroundColor: scrolled ? glassBgScrolled : glassBg,
              backdropFilter:      'blur(28px) saturate(180%) brightness(1.08)',
              WebkitBackdropFilter:'blur(28px) saturate(180%) brightness(1.08)',
              transition: 'background-color 0.4s ease',
            }}
          >
            {/* Specular sheen — top reflection */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 pointer-events-none"
              style={{
                height: '55%',
                background: specularTop,
                borderRadius: 'inherit',
              }}
            />

            {/* Noise texture overlay for frosted feel */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                opacity: dark ? 0.032 : 0.045,
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                backgroundSize: '160px 160px',
              }}
            />

            {/* Top aurora stripe */}
            <motion.div
              className="absolute top-0 left-0 right-0 h-px pointer-events-none"
              style={{
                background: `linear-gradient(90deg, transparent 0%, ${dark ? 'rgba(47,47,228,0.9)' : 'rgba(122,170,206,0.8)'} 40%, ${dark ? 'rgba(156,213,255,0.7)' : 'rgba(53,88,114,0.5)'} 60%, transparent 100%)`,
                opacity: scrolled ? 1 : 0.4,
                borderRadius: '22px 22px 0 0',
                transition: 'opacity 0.4s ease',
              }}
            />

            <nav className="px-4 sm:px-6 h-[62px] flex items-center gap-6 whitespace-nowrap">

              {/* Logo — hidden when scrolled */}
              <AnimatePresence initial={false}>
                {!scrolled && (
                  <motion.a
                    key="logo"
                    href="#"
                    onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                    className="flex items-center gap-2.5 shrink-0 group"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="relative w-8 h-8 rounded-xl flex items-center justify-center
                      bg-[#2F2FE4]/15 border border-[#2F2FE4]/35
                      group-hover:bg-[#2F2FE4]/28 transition-colors duration-300">
                      <Zap size={15} strokeWidth={2.5} className="text-[#2F2FE4]" />
                      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100
                        transition-opacity duration-400"
                        style={{ boxShadow: '0 0 18px rgba(47,47,228,0.55)' }} />
                    </div>
                    <span
                      className="font-black text-[17px] tracking-tight"
                      style={{ color: dark ? '#ffffff' : '#355872' }}
                    >
                      AURORA
                      <span
                        className="text-[#2F2FE4]"
                        style={{ filter: dark ? 'drop-shadow(0 0 8px rgba(47,47,228,0.6))' : 'none' }}
                      >
                        26
                      </span>
                    </span>
                  </motion.a>
                )}
              </AnimatePresence>

              {/* Desktop links */}
              <ul className="hidden md:flex items-center gap-7">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.label}
                    label={link.label}
                    dark={dark}
                    onClick={() => handleNav(link.href)}
                  />
                ))}
              </ul>

              {/* Right controls */}
              <div className="flex items-center gap-2.5 shrink-0">
                <ThemeToggle dark={dark} toggle={toggle} />

                {/* Desktop CTA */}
                <motion.button
                  onClick={() => setRegisterOpen(true)}
                  whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(47,47,228,0.55)' }}
                  whileTap={{ scale: 0.96 }}
                  className="hidden md:flex items-center gap-1.5 px-5 py-[9px] text-sm font-semibold
                    rounded-xl text-white bg-[#2F2FE4]
                    shadow-[0_0_20px_rgba(47,47,228,0.3)]
                    transition-all duration-300"
                >
                  Register Now
                  <ArrowRight size={13} strokeWidth={2.5} />
                </motion.button>

                {/* Mobile hamburger */}
                <motion.button
                  onClick={() => setMenuOpen(o => !o)}
                  aria-label="Toggle menu"
                  whileTap={{ scale: 0.88 }}
                  className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] rounded-xl
                    border transition-colors duration-200"
                  style={{
                    background: dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                    borderColor: dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  }}
                >
                  <motion.span
                    animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="block w-[15px] h-0.5 rounded-full"
                    style={{ background: dark ? '#ffffff' : '#355872' }}
                  />
                  <motion.span
                    animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.18 }}
                    className="block w-[15px] h-0.5 rounded-full"
                    style={{ background: dark ? '#ffffff' : '#355872' }}
                  />
                  <motion.span
                    animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="block w-[15px] h-0.5 rounded-full"
                    style={{ background: dark ? '#ffffff' : '#355872' }}
                  />
                </motion.button>
              </div>
            </nav>
          </motion.header>
        </motion.div>
      </motion.div>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.26 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 md:hidden"
              style={{
                background: dark ? 'rgba(8,6,22,0.65)' : 'rgba(247,248,240,0.7)',
                backdropFilter: 'blur(8px)',
              }}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 md:hidden w-[min(320px,100vw)]
                flex flex-col border-l"
              style={{
                background: dark ? 'rgba(8,6,22,0.97)' : 'rgba(247,248,240,0.97)',
                backdropFilter: 'blur(28px)',
                borderColor: dark ? 'rgba(47,47,228,0.18)' : 'rgba(122,170,206,0.3)',
              }}
            >
              <div
                className="flex items-center justify-between px-5 py-4 border-b"
                style={{ borderColor: dark ? 'rgba(47,47,228,0.12)' : 'rgba(122,170,206,0.18)' }}
              >
                <span className="font-black text-[16px]" style={{ color: dark ? '#ffffff' : '#355872' }}>
                  AURORA<span className="text-[#2F2FE4]">26</span>
                </span>
                <motion.button
                  onClick={() => setMenuOpen(false)}
                  whileTap={{ scale: 0.88, rotate: 90 }}
                  transition={{ duration: 0.16 }}
                  aria-label="Close menu"
                  className="w-9 h-9 flex items-center justify-center rounded-xl border"
                  style={{
                    background: dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                    borderColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                    color: dark ? '#ffffff' : '#355872',
                  }}
                >
                  <X size={17} strokeWidth={2} />
                </motion.button>
              </div>

              <nav className="flex-1 overflow-y-auto px-3 py-5 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + i * 0.05, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => handleNav(link.href)}
                    className="w-full text-left flex items-center justify-between
                      px-4 py-[14px] rounded-2xl text-[15px] font-medium
                      transition-all duration-200 group"
                    style={{ color: dark ? 'rgba(255,255,255,0.72)' : 'rgba(53,88,114,0.75)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = dark ? 'rgba(47,47,228,0.1)' : 'rgba(156,213,255,0.2)'
                      e.currentTarget.style.color = dark ? '#ffffff' : '#355872'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.color = dark ? 'rgba(255,255,255,0.72)' : 'rgba(53,88,114,0.75)'
                    }}
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      size={13}
                      className="-translate-x-1 opacity-0 group-hover:opacity-50 group-hover:translate-x-0
                        transition-all duration-200"
                    />
                  </motion.button>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.32 }}
                className="px-4 py-5 border-t"
                style={{ borderColor: dark ? 'rgba(47,47,228,0.12)' : 'rgba(122,170,206,0.18)' }}
              >
                <button
                  onClick={() => { setMenuOpen(false); setRegisterOpen(true) }}
                  className="w-full py-[14px] rounded-2xl text-[15px] font-bold text-white
                    bg-[#2F2FE4] active:scale-[0.97] transition-all duration-200"
                  style={{ boxShadow: '0 0 28px rgba(47,47,228,0.4)' }}
                >
                  Register Now
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <RegisterModal open={registerOpen} onClose={() => setRegisterOpen(false)} />
    </>
  )
}
