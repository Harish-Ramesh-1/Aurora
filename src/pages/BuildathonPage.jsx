import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Code2, Users, Clock, Trophy, Award, Medal, CheckCircle2, Calendar, Star, Layers } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import RegisterModal from '../components/RegisterModal'

const rules = [
  // General
  'Register individually or in teams of up to 4 members; all registrations must be completed before the deadline.',
  'Teams must use a consistent name across all submissions and communications throughout the event.',
  // Pre-Event
  'Problem statements will be released 5 days before the event — use that time to research and ideate.',
  'Teams must create and submit their GitHub repository link prior to the Buildathon start (can be empty or partially developed).',
  // Submission
  'Pitch decks must be uploaded to Google Drive, named after the team, and the link submitted before judging.',
  'Final submissions must include a working prototype or product, a presentation (PPT), and a live demo in Phase 3.',
  // Conduct
  'The panel\'s decisions are final and binding in all matters of evaluation and awards.',
]

const judgingPhases = [
  {
    phase: 'Ignition Round',
    label: 'First Impression Pitch',
    note: 'A prepared pitch is mandatory — participants must arrive with their idea ready before Round 1. Partial builds are also welcome.',
    unit: 'AP',
    criteria: [
      { label: 'Problem Clarity',      pct: 25 },
      { label: 'Idea & Innovation',     pct: 25 },
      { label: 'Layman Explanation',    pct: 20 },
      { label: 'Presentation Quality', pct: 15 },
      { label: 'Confidence & Delivery',pct: 15 },
    ],
  },
  {
    phase: 'Sustain Sprint',
    label: 'Build & Prove',
    note: 'Scored in Aura Points (AP) — rewards real progress, smart AI use, and game participation.',
    unit: 'AP',
    criteria: [
      { label: 'Project Reality',       pct: 40 },
      { label: 'Level of Progress',     pct: 35 },
      { label: 'LogicRush Participation', pct: 25 },
    ],
  },
  {
    phase: 'Proof of Impact',
    label: 'Final Product & Demo',
    note: 'Evaluates execution depth, real-world viability, and live demo quality.',
    unit: '%',
    criteria: [
      { label: 'Working Prototype',      pct: 25 },
      { label: 'Technical Execution',    pct: 20 },
      { label: 'Innovation & Impact',    pct: 20 },
      { label: 'Demo & User Experience', pct: 15 },
      { label: 'Q&A Performance',        pct: 10 },
      { label: 'Presentation',           pct: 10 },
    ],
  },
]

const rounds = [
  { phase: 'Kickoff', label: 'Registration & Briefing',   desc: 'Teams check in, tracks are revealed, and problem briefs are distributed.',                        date: 'Apr 29', time: '9:00 – 10:00 AM' },
  { phase: 'Round 1', label: 'Ignition Round',             desc: 'First impression pitch — present your idea, showcase preparation, and earn AP.',                  date: 'Apr 29', time: '10:00 AM – 2:00 PM' },
  { phase: 'Lunch',   label: 'Break',                      desc: 'Rest and recharge before the afternoon sprint.',                                                   date: 'Apr 29', time: '2:00 – 3:00 PM' },
  { phase: 'Round 2', label: 'Sustain Sprint',              desc: 'Build, prove progress, and participate in LogicRush to earn Aura Points.',                       date: 'Apr 29', time: '3:00 – 7:00 PM' },
  { phase: 'Round 3', label: 'Proof of Impact',             desc: 'Live demo of your final product to the expert jury — showcase execution and real-world impact.',  date: 'Apr 30', time: '9:00 AM – 1:00 PM' },
  { phase: 'Lunch',   label: 'Break',                      desc: 'Final break before the closing ceremony.',                                                        date: 'Apr 30', time: '1:00 – 2:00 PM' },
  { phase: 'Finale',  label: 'Winners & Closing Ceremony', desc: "Top teams recognised, awards presented, and Aurora '26 GreenStack concludes.",                   date: 'Apr 30', time: '2:00 PM onwards' },
]

const prizes = [
  { Icon: Trophy, iconColor: '#FFD700', title: 'Best Team',       award: 'Mystery Box worth ₹5,000 + Certificate + Medal' },
  { Icon: Award,  iconColor: '#C0C0C0', title: 'Runner-Up',       award: 'Mystery Box worth ₹3,000 + Certificate + Medal' },
  { Icon: Medal,  iconColor: '#CD7F32', title: 'Best Innovation', award: 'Support & mentorship for next phase of growth' },
  { Icon: Star,   iconColor: '#9CD5FF', title: 'All Participants', award: 'Certificate of Participation' },
]

export default function BuildathonPage() {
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
            src="/hackathon.jpg" alt="GreenStack Buildathon"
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
              <Code2 size={24} strokeWidth={1.7} style={{ color: '#9CD5FF' }} />
            </motion.div>
            <div>
              <motion.p variants={item}
                className="text-[11px] font-bold uppercase tracking-[0.2em] mb-1"
                style={{ color: 'rgba(255,255,255,0.55)' }}
              >
                Aurora '26 · Buildathon
              </motion.p>
              <motion.h1 variants={item}
                className="text-3xl sm:text-4xl lg:text-[50px] font-black text-white leading-tight"
                style={{ textShadow: '0 2px 20px rgba(8,6,22,0.60)' }}
              >
                GreenStack : Buildathon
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
              A 12-hour intensive buildathon centred on Sustainable Development Growth — GreenStack brings
              together students, developers, and innovators to build real-world sustainability solutions.
              Compete solo or in teams of up to 4, across 3 structured phases of ideation, development, and
              refinement, evaluated by 5 expert judges from Agriculture, Technology, and Communication.
            </motion.p>
            {/* Quick stats row */}
            <motion.div variants={item} className="flex flex-wrap gap-3 mb-6">
              {[
                { icon: Users,    text: 'Individual or team of up to 4' },
                { icon: Clock,    text: '12 hours · 3 Phases' },
                { icon: Calendar, text: 'Apr 29–30, 2026' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] font-medium"
                  style={{ background: cardBg, border: `1px solid ${cardBdr}`, color: sub }}>
                  <Icon size={13} strokeWidth={2} style={{ color: pillClr }} />
                  {text}
                </div>
              ))}
            </motion.div>

            {/* Pricing tiers */}
            <motion.div variants={item}>
              <p className="text-[11px] font-bold uppercase tracking-widest mb-3"
                style={{ color: dark ? 'rgba(156,213,255,0.50)' : 'rgba(53,88,114,0.45)' }}>
                Registration Fee
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Solo',   members: '1 member',  price: '₹99' },
                  { label: 'Duo',    members: '2 members', price: '₹169' },
                  { label: 'Triple', members: '3 members', price: '₹249' },
                  { label: 'Quad',   members: '4 members', price: '₹299' },
                ].map(({ label, members, price }) => (
                  <div key={label}
                    className="relative flex flex-col items-center justify-center gap-1 py-4 px-3 rounded-2xl overflow-hidden"
                    style={{
                      background: dark ? 'rgba(22,46,147,0.14)' : 'rgba(156,213,255,0.12)',
                      border: `1px solid ${cardBdr}`,
                    }}
                  >
                    <span className="text-[22px] font-black leading-none"
                      style={{
                        color: dark ? '#9CD5FF' : '#355872',
                        textShadow: dark ? '0 0 18px rgba(156,213,255,0.35)' : 'none',
                      }}>
                      {price}
                    </span>
                    <span className="text-[12px] font-semibold" style={{ color: dark ? 'rgba(255,255,255,0.80)' : '#355872' }}>
                      {label}
                    </span>
                    <span className="text-[10.5px]" style={{ color: sub }}>
                      {members}
                    </span>
                  </div>
                ))}
              </div>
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

          {/* Judging Criteria — section label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }} viewport={{ once: true }}
            className="flex items-center gap-3 mb-5"
          >
            <div className="h-px flex-1" style={{ background: dark ? 'rgba(22,46,147,0.28)' : 'rgba(122,170,206,0.28)' }} />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em]"
              style={{ color: dark ? 'rgba(156,213,255,0.55)' : 'rgba(53,88,114,0.48)' }}>
              Judging Criteria
            </span>
            <div className="h-px flex-1" style={{ background: dark ? 'rgba(22,46,147,0.28)' : 'rgba(122,170,206,0.28)' }} />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6 items-stretch">
            {judgingPhases.map(({ phase, label, note, unit, criteria }, pi) => (
              <motion.div key={phase}
                initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, ease: [0.22,1,0.36,1], delay: pi * 0.10 }} viewport={{ once: true }}
                className="relative rounded-2xl overflow-hidden flex flex-col"
                style={{
                  background: dark ? 'rgba(14,12,42,0.80)' : '#ffffff',
                  border: `1px solid ${cardBdr}`,
                  backdropFilter: 'blur(20px)',
                  boxShadow: dark ? '0 8px 32px rgba(8,6,22,0.50)' : '0 4px 24px rgba(53,88,114,0.08)',
                }}
              >
                {/* Coloured top accent bar */}
                <div className="h-1 w-full" style={{
                  background: pi === 0
                    ? 'linear-gradient(90deg,#162E93,#2F2FE4)'
                    : pi === 1
                    ? 'linear-gradient(90deg,#1A1953,#162E93)'
                    : 'linear-gradient(90deg,#2F2FE4,#9CD5FF)',
                }} />

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  {/* Phase badge + title */}
                  <div className="mb-5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-[0.18em] mb-2"
                      style={{
                        background: dark ? 'rgba(47,47,228,0.18)' : 'rgba(156,213,255,0.22)',
                        border: `1px solid ${dark ? 'rgba(47,47,228,0.35)' : 'rgba(122,170,206,0.38)'}`,
                        color: pillClr,
                      }}>
                      {phase}
                    </span>
                    <h2 className="text-[15px] font-black leading-snug" style={{ color: heading }}>{label}</h2>
                  </div>

                  {/* Criteria list */}
                  <div className="flex flex-col gap-3 mb-5 flex-1">
                    {criteria.map(({ label: cl, pct }) => (
                      <div key={cl}>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <p className="text-[12.5px] font-semibold leading-tight" style={{ color: heading }}>{cl}</p>
                          <span className="text-[11px] font-black tabular-nums shrink-0 px-1.5 py-0.5 rounded-md"
                            style={{
                              background: dark ? 'rgba(47,47,228,0.18)' : 'rgba(156,213,255,0.20)',
                              color: pillClr,
                            }}>
                            {pct}{unit}
                          </span>
                        </div>
                        {/* Segmented progress bar */}
                        <div className="flex gap-0.5" style={{ height: 4 }}>
                          {Array.from({ length: 10 }).map((_, i) => (
                            <div key={i} className="flex-1 rounded-full" style={{
                              background: i < Math.round(pct / 10)
                                ? (dark ? 'linear-gradient(90deg,#2F2FE4,#9CD5FF)' : 'linear-gradient(90deg,#355872,#9CD5FF)')
                                : (dark ? 'rgba(255,255,255,0.07)' : 'rgba(53,88,114,0.10)'),
                            }} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Note footer */}
                  <div className="mt-auto pt-4 border-t flex items-start gap-2"
                    style={{ borderColor: dark ? 'rgba(22,46,147,0.22)' : 'rgba(122,170,206,0.22)' }}>
                    <span className="text-[10px] shrink-0 mt-0.5" style={{ color: pillClr }}>ⓘ</span>
                    <p className="text-[11px] italic leading-relaxed"
                      style={{ color: dark ? 'rgba(255,255,255,0.38)' : 'rgba(53,88,114,0.48)' }}>
                      {note}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Case Study Note */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, ease: [0.22,1,0.36,1] }} viewport={{ once: true }}
            className="rounded-2xl p-5 sm:p-6 mb-4 flex items-start gap-4"
            style={{ background: dark ? 'rgba(22,46,147,0.12)' : 'rgba(156,213,255,0.14)', border: `1px solid ${cardBdr}` }}
          >
            <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
              style={{ background: dark ? 'rgba(22,46,147,0.28)' : 'rgba(122,170,206,0.22)', border: `1px solid ${cardBdr}` }}>
              <Calendar size={14} strokeWidth={2} style={{ color: pillClr }} />
            </div>
            <div>
              <p className="text-[13px] font-bold mb-1" style={{ color: heading }}>Case Study — Shared 5 Days Before the Event</p>
              <p className="text-[13px] leading-relaxed" style={{ color: sub }}>
                A detailed <strong style={{ color: pillClr }}>case study & problem statements</strong> will be sent to all registered participants
                via <strong style={{ color: pillClr }}>email 5 days before the hackathon</strong>, along with a <strong style={{ color: pillClr }}>PPT template</strong> to help structure your pitch. Use this window to research,
                ideate, and prepare — partial builds and pre-planned solutions are fully allowed.
              </p>
            </div>
          </motion.div>

          {/* Format Note */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, ease: [0.22,1,0.36,1] }} viewport={{ once: true }}
            className="rounded-2xl p-5 sm:p-6 mb-6 flex items-start gap-4"
            style={{ background: dark ? 'rgba(47,47,228,0.08)' : 'rgba(156,213,255,0.12)', border: `1px solid ${cardBdr}` }}
          >
            <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
              style={{ background: dark ? 'rgba(47,47,228,0.22)' : 'rgba(122,170,206,0.22)', border: `1px solid ${cardBdr}` }}>
              <Layers size={14} strokeWidth={2} style={{ color: pillClr }} />
            </div>
            <div>
              <p className="text-[13px] font-bold mb-1" style={{ color: heading }}>8 SDG-Aligned Tracks</p>
              <p className="text-[13px] leading-relaxed" style={{ color: sub }}>
                Teams choose one of <strong style={{ color: pillClr }}>8 sustainability tracks</strong> revealed at the kickoff.
                Each track maps to one or more UN Sustainable Development Goals. Your solution must address
                the real-world challenge defined for your chosen track.
              </p>
            </div>
          </motion.div>

          {/* Timeline / Rounds */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, ease: [0.22,1,0.36,1] }} viewport={{ once: true }}
            className="rounded-2xl p-6 sm:p-7 mb-10"
            style={{ background: cardBg, border: `1px solid ${cardBdr}`, backdropFilter: 'blur(16px)' }}
          >
            <h2 className="text-base font-bold mb-6" style={{ color: heading }}>Event Schedule</h2>
            <div className="flex flex-col">
              {rounds.map(({ phase, label, desc, date, time }, i) => (
                <div key={`${phase}-${i}`} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full mt-1 shrink-0"
                      style={{
                        background: phase === 'Lunch' ? (dark ? 'rgba(255,255,255,0.18)' : 'rgba(53,88,114,0.25)') : (dark ? '#2F2FE4' : '#355872'),
                        boxShadow: phase !== 'Lunch' && dark ? '0 0 10px rgba(47,47,228,0.80)' : 'none',
                      }} />
                    {i < rounds.length - 1 && (
                      <div className="w-px flex-1 my-1"
                        style={{ background: dark ? 'rgba(47,47,228,0.25)' : 'rgba(122,170,206,0.30)' }} />
                    )}
                  </div>
                  <div className="pb-6">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: phase === 'Lunch' ? sub : pillClr }}>{phase}</span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full"
                        style={{ background: pill, color: sub }}>{date}</span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full font-medium"
                        style={{ background: dark ? 'rgba(47,47,228,0.14)' : 'rgba(156,213,255,0.20)', color: pillClr }}>{time}</span>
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
