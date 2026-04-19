import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Palette, Users, Clock, Trophy, Award, Medal, CheckCircle2, Calendar, Star, AlignLeft, FileImage } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import RegisterModal from '../components/RegisterModal'

const rules = [
  'All posters must be entirely original and handmade — plagiarism or copied designs will result in immediate disqualification.',
  'Posters must be completed within the allotted time; submissions after the deadline will not be accepted.',
  'Participants must maintain discipline and show respect towards fellow participants, judges, and organizers at all times.',
  'Posters must not contain offensive, irrelevant, or inappropriate content of any kind.',
  'The panel\'s decisions are final and binding in all matters of evaluation and awards.',
]

const judgingCriteria = [
  { label: 'Creativity & Originality',           desc: 'How unique and imaginative is the design?' },
  { label: 'Relevance to Theme (SDGs/Earth Day)', desc: 'Does the poster meaningfully address the assigned theme?' },
  { label: 'Visual Appeal & Presentation',        desc: 'Is the poster aesthetically strong and well-composed?' },
  { label: 'Message Clarity & Impact',            desc: 'Does the poster communicate its message clearly and powerfully?' },
]

const rounds = [
  { phase: 'Phase 1', label: 'Event Begins',        desc: 'Participants are seated and charts are distributed by the organizers.',                                                     date: 'Apr 29' },
  { phase: 'Phase 2', label: 'Poster Creation',     desc: 'Participants create their handmade poster within 60 minutes. Drawing and painting materials must be brought by the participant.', date: 'Apr 29' },
  { phase: 'Phase 3', label: 'Presentation',        desc: 'Each participant gets 5–7 minutes to present their poster idea. Strict adherence to the time limit is required.',             date: 'Apr 29' },
  { phase: 'Finale',  label: 'Winners Announced',   desc: 'Top designers recognised at the closing ceremony.',                                                                            date: 'Apr 30' },
]

const prizes = [
  { Icon: Trophy, iconColor: '#FFD700', title: 'Best Design',  award: 'Certificate + Goodies' },
  { Icon: Award,  iconColor: '#C0C0C0', title: 'Runner-Up',    award: 'Certificate + Goodies' },
  { Icon: Medal,  iconColor: '#CD7F32', title: 'Most Creative', award: 'Certificate' },
]

export default function PosterMakingPage() {
  const navigate = useNavigate()
  const { dark }  = useTheme()
  const [modalOpen, setModalOpen] = useState(false)

  const bg      = dark ? '#080616' : '#F7F8F0'
  const heading = dark ? '#ffffff' : '#355872'
  const sub     = dark ? 'rgba(255,255,255,0.58)' : 'rgba(53,88,114,0.66)'
  const cardBg  = dark ? 'rgba(26,25,83,0.55)'   : 'rgba(156,213,255,0.10)'
  const cardBdr = dark ? 'rgba(22,46,147,0.32)'  : 'rgba(122,170,206,0.30)'
  const pill    = dark ? 'rgba(22,46,147,0.20)'  : 'rgba(156,213,255,0.18)'
  const pillBdr = dark ? 'rgba(22,46,147,0.40)'  : 'rgba(122,170,206,0.36)'
  const pillClr = dark ? 'rgba(156,213,255,0.88)' : '#355872'

  const item    = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22,1,0.36,1] } } }
  const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.10 } } }

  return (
    <>
      <div className="min-h-screen" style={{ background: bg, transition: 'background 0.5s' }}>

        {/* ── Hero Banner ── */}
        <div className="relative w-full overflow-hidden" style={{ height: 360 }}>
          <img
            src="/poster-making.jpg" alt="Poster Making"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(8,6,22,0.28) 0%, rgba(8,6,22,0.84) 100%)' }}
          />

          {/* Back button — floats on banner */}
          <motion.button
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.22,1,0.36,1] }}
            onClick={() => navigate(-1)}
            className="absolute top-6 left-6 sm:left-10 flex items-center gap-2 text-sm font-medium group"
            style={{ color: 'rgba(255,255,255,0.72)' }}
          >
            <motion.span className="flex items-center" whileHover={{ x: -3 }} transition={{ duration: 0.2 }}>
              <ArrowLeft size={15} strokeWidth={2} />
            </motion.span>
            <span className="group-hover:underline underline-offset-2">Back to Events</span>
          </motion.button>

          {/* Icon + title overlay */}
          <motion.div
            variants={stagger} initial="hidden" animate="show"
            className="absolute bottom-0 left-0 right-0 px-6 sm:px-10 pb-8 flex items-end gap-4"
          >
            <motion.div variants={item}
              className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                background: 'rgba(8,6,22,0.55)',
                border: '1px solid rgba(255,255,255,0.18)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 4px 20px rgba(8,6,22,0.50)',
              }}
            >
              <Palette size={24} strokeWidth={1.7} style={{ color: '#9CD5FF' }} />
            </motion.div>
            <div>
              <motion.p variants={item}
                className="text-[11px] font-bold uppercase tracking-[0.2em] mb-1"
                style={{ color: 'rgba(255,255,255,0.55)' }}
              >
                Aurora '26 · Poster Making
              </motion.p>
              <motion.h1 variants={item}
                className="text-3xl sm:text-4xl lg:text-[50px] font-black text-white leading-tight"
                style={{ textShadow: '0 2px 20px rgba(8,6,22,0.60)' }}
              >
                Poster Making
              </motion.h1>
            </div>
          </motion.div>
        </div>

        {/* ── Content ── */}
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14">

          {/* Description + quick stats */}
          <motion.div variants={stagger} initial="hidden" animate="show" className="mb-12">
            <motion.p variants={item}
              className="text-base sm:text-[17px] leading-relaxed max-w-2xl mb-7"
              style={{ color: sub }}>
              Turn your vision for a sustainable world into a powerful visual statement.
              Whether you're a digital artist or a hand-drawn illustrator, this is your
              canvas to inspire action on the SDGs.
            </motion.p>
            <motion.div variants={item} className="flex flex-wrap gap-3">
              {[
                { icon: Users,    text: 'Individual' },
                { icon: Clock,    text: '60 min creation · 5–7 min presentation' },
                { icon: Calendar, text: 'Apr 29, 2026' },
                { icon: Trophy,   text: '₹49 per person' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] font-medium"
                  style={{ background: cardBg, border: `1px solid ${cardBdr}`, color: sub }}>
                  <Icon size={13} strokeWidth={2} style={{ color: pillClr }} />
                  {text}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6 mb-6">

            {/* Rules */}
            <motion.div
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, ease: [0.22,1,0.36,1] }} viewport={{ once: true }}
              className="rounded-2xl p-6 sm:p-7"
              style={{ background: cardBg, border: `1px solid ${cardBdr}`, backdropFilter: 'blur(16px)' }}
            >
              <h2 className="text-base font-bold mb-5" style={{ color: heading }}>Rules & Guidelines</h2>
              <ul className="flex flex-col gap-3">
                {rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5 text-[13px] leading-relaxed" style={{ color: sub }}>
                    <CheckCircle2 size={14} strokeWidth={2} className="mt-0.5 shrink-0" style={{ color: pillClr }} />
                    {rule}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Prizes */}
            <motion.div
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, ease: [0.22,1,0.36,1], delay: 0.08 }} viewport={{ once: true }}
              className="rounded-2xl p-6 sm:p-7"
              style={{ background: cardBg, border: `1px solid ${cardBdr}`, backdropFilter: 'blur(16px)' }}
            >
              <h2 className="text-base font-bold mb-5" style={{ color: heading }}>Recognition</h2>
              <div className="flex flex-col gap-5">
                {prizes.map(({ Icon, iconColor, title, award }) => (
                  <div key={title} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: dark ? 'rgba(26,25,83,0.80)' : 'rgba(156,213,255,0.18)', border: `1px solid ${cardBdr}` }}>
                      <Icon size={20} strokeWidth={1.8} style={{ color: iconColor }} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: heading }}>{title}</p>
                      <p className="text-[12.5px]" style={{ color: sub }}>{award}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Judging Criteria */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, ease: [0.22,1,0.36,1] }} viewport={{ once: true }}
            className="rounded-2xl p-6 sm:p-7 mb-6"
            style={{ background: cardBg, border: `1px solid ${cardBdr}`, backdropFilter: 'blur(16px)' }}
          >
            <h2 className="text-base font-bold mb-5" style={{ color: heading }}>Judging Criteria</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {judgingCriteria.map(({ label, desc }) => (
                <div key={label} className="flex items-start gap-3 p-3.5 rounded-xl"
                  style={{ background: dark ? 'rgba(22,46,147,0.12)' : 'rgba(156,213,255,0.10)', border: `1px solid ${cardBdr}` }}>
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: dark ? 'rgba(47,47,228,0.22)' : 'rgba(122,170,206,0.20)', border: `1px solid ${cardBdr}` }}>
                    <Star size={12} strokeWidth={2} style={{ color: pillClr }} />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold mb-0.5" style={{ color: heading }}>{label}</p>
                    <p className="text-[12px] leading-relaxed" style={{ color: sub }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Theme + Specs Note */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, ease: [0.22,1,0.36,1] }} viewport={{ once: true }}
            className="rounded-2xl p-5 sm:p-6 mb-6"
            style={{ background: dark ? 'rgba(47,47,228,0.08)' : 'rgba(156,213,255,0.12)', border: `1px solid ${cardBdr}` }}
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: dark ? 'rgba(47,47,228,0.22)' : 'rgba(122,170,206,0.22)', border: `1px solid ${cardBdr}` }}>
                <FileImage size={14} strokeWidth={2} style={{ color: pillClr }} />
              </div>
              <div>
                <p className="text-[13px] font-bold mb-1" style={{ color: heading }}>Theme</p>
                <p className="text-[13px] leading-relaxed" style={{ color: sub }}>
                  Posters must be based on <strong style={{ color: pillClr }}>Sustainable Development Goals (SDGs)</strong> or <strong style={{ color: pillClr }}>Earth Day</strong>.
                  Charts will be provided by the organizers.
                  Participants are required to bring their own <strong style={{ color: pillClr }}>drawing and painting materials</strong>.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: dark ? 'rgba(47,47,228,0.22)' : 'rgba(122,170,206,0.22)', border: `1px solid ${cardBdr}` }}>
                <AlignLeft size={14} strokeWidth={2} style={{ color: pillClr }} />
              </div>
              <div>
                <p className="text-[13px] font-bold mb-1" style={{ color: heading }}>Poster Specifications</p>
                <p className="text-[13px] leading-relaxed" style={{ color: sub }}>
                  Posters must be original and handmade. Content should be clear, creative, and directly relevant to the chosen theme.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Timeline / Phases */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, ease: [0.22,1,0.36,1] }} viewport={{ once: true }}
            className="rounded-2xl p-6 sm:p-7 mb-10"
            style={{ background: cardBg, border: `1px solid ${cardBdr}`, backdropFilter: 'blur(16px)' }}
          >
            <h2 className="text-base font-bold mb-6" style={{ color: heading }}>Event Phases</h2>
            <div className="flex flex-col">
              {rounds.map(({ phase, label, desc, date }, i) => (
                <div key={phase} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full mt-1 shrink-0"
                      style={{ background: dark ? '#2F2FE4' : '#355872',
                        boxShadow: dark ? '0 0 10px rgba(47,47,228,0.80)' : 'none' }} />
                    {i < rounds.length - 1 && (
                      <div className="w-px flex-1 my-1"
                        style={{ background: dark ? 'rgba(47,47,228,0.25)' : 'rgba(122,170,206,0.30)' }} />
                    )}
                  </div>
                  <div className="pb-6">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: pillClr }}>{phase}</span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full"
                        style={{ background: pill, color: sub }}>{date}</span>
                    </div>
                    <p className="text-sm font-semibold mb-0.5" style={{ color: heading }}>{label}</p>
                    <p className="text-[13px]" style={{ color: sub }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22,1,0.36,1] }} viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <motion.button
              onClick={() => setModalOpen(true)}
              whileHover={{ scale: 1.03, boxShadow: dark ? '0 0 32px rgba(47,47,228,0.50)' : '0 8px 28px rgba(53,88,114,0.26)' }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 flex items-center justify-center gap-2 py-[14px] rounded-2xl text-[15px] font-bold text-white"
              style={{
                background: dark ? 'linear-gradient(135deg,#2F2FE4 0%,#162E93 100%)' : '#355872',
                boxShadow: dark ? '0 0 18px rgba(47,47,228,0.30)' : 'none',
              }}
            >
              Register Now
            </motion.button>
            <motion.button
              onClick={() => navigate(-1)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 flex items-center justify-center gap-2 py-[14px] rounded-2xl text-[15px] font-medium"
              style={{ background: cardBg, border: `1px solid ${cardBdr}`, color: sub }}
            >
              <ArrowLeft size={15} strokeWidth={2} />
              Back to Events
            </motion.button>
          </motion.div>

        </div>
      </div>
      <RegisterModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
