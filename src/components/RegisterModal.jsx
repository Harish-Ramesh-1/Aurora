import { motion, AnimatePresence } from 'framer-motion'
import { X, Code2, Lightbulb, Mic2, Palette } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useNavigate } from 'react-router-dom'

const EVENTS = [
  { icon: Code2,     title: 'Hackathon',     price: '₹99', priceNote: 'starting',   link: '/events/hackathon/register', isInternal: true },
  { icon: Lightbulb, title: 'Idea Pitching', price: '₹69', priceNote: 'per team',   link: '/events/idea-pitching/register', isInternal: true },
  { icon: Mic2,      title: 'Debate',        price: '₹49', priceNote: 'per person', link: '/events/debate/register', isInternal: true },
  { icon: Palette,   title: 'Poster Making', price: '₹49', priceNote: 'per person', link: '/events/poster-making/register', isInternal: true },
]

export default function RegisterModal({ open, onClose }) {
  const { dark } = useTheme()
  const navigate = useNavigate()

  const cardBg  = dark ? 'rgba(13,11,36,0.97)'  : 'rgba(255,255,255,0.98)'
  const heading = dark ? '#ffffff'               : '#355872'
  const sub     = dark ? 'rgba(255,255,255,0.52)' : 'rgba(53,88,114,0.62)'
  const rowBg   = dark ? 'rgba(22,46,147,0.12)'  : 'rgba(156,213,255,0.10)'
  const rowBdr  = dark ? 'rgba(22,46,147,0.28)'  : 'rgba(122,170,206,0.28)'
  const pillClr = dark ? 'rgba(156,213,255,0.90)' : '#355872'

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="reg-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-50"
            style={{ background: 'rgba(8,6,22,0.75)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}
          />

          {/* Panel */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              key="reg-panel"
              initial={{ opacity: 0, scale: 0.90, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-md rounded-3xl p-6 sm:p-8 pointer-events-auto"
              style={{
                background: cardBg,
                border: `1px solid ${rowBdr}`,
                boxShadow: dark
                  ? '0 32px 80px rgba(8,6,22,0.85), 0 0 0 1px rgba(22,46,147,0.16)'
                  : '0 24px 60px rgba(53,88,114,0.16)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
              }}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                style={{ background: rowBg, border: `1px solid ${rowBdr}`, color: sub }}
              >
                <X size={14} strokeWidth={2.5} />
              </button>

              <h2 className="text-[18px] font-black mb-1" style={{ color: heading }}>
                Register for Aurora '26
              </h2>
              <p className="text-[13px] mb-6" style={{ color: sub }}>
                Select an event below to register.
              </p>

              <div className="flex flex-col gap-3">
                {EVENTS.map(({ icon: Icon, title, price, priceNote, link, isInternal }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.32, ease: [0.22,1,0.36,1], delay: 0.06 + i * 0.06 }}
                    className="flex items-center gap-4 px-4 py-3 rounded-2xl"
                    style={{ background: rowBg, border: `1px solid ${rowBdr}` }}
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: dark ? 'rgba(22,46,147,0.22)' : 'rgba(156,213,255,0.22)',
                               border: `1px solid ${rowBdr}` }}
                    >
                      <Icon size={16} strokeWidth={1.8} style={{ color: pillClr }} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[13.5px] font-semibold leading-tight" style={{ color: heading }}>{title}</p>
                      <p className="text-[11.5px] mt-0.5" style={{ color: sub }}>
                        {price} <span className="opacity-70">{priceNote}</span>
                      </p>
                    </div>

                    {isInternal ? (
                      <button
                        onClick={() => {
                          onClose()
                          navigate(link)
                        }}
                        className="shrink-0 px-4 py-[9px] rounded-xl text-[12px] font-bold text-white
                          transition-opacity hover:opacity-90 active:scale-95"
                        style={{
                          background: dark
                            ? 'linear-gradient(135deg,#2F2FE4 0%,#162E93 100%)'
                            : '#355872',
                        }}
                      >
                        Register
                      </button>
                    ) : (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 px-4 py-[9px] rounded-xl text-[12px] font-bold text-white
                          transition-opacity hover:opacity-90 active:scale-95"
                        style={{
                          background: dark
                            ? 'linear-gradient(135deg,#2F2FE4 0%,#162E93 100%)'
                            : '#355872',
                        }}
                      >
                        Register
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
