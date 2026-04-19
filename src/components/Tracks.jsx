import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import {
  Leaf, Droplets, Sun, Sprout, Recycle, Globe, Wind, TreePine,
} from 'lucide-react'

const tracks = [
  { icon: Leaf,     label: 'Climate Action',              desc: 'Build tools for carbon tracking, emissions monitoring, and real-time climate intelligence aligned with SDG 13.' },
  { icon: Sprout,   label: 'Sustainable Agriculture',      desc: 'Innovate across precision farming, crop health monitoring, soil sensing, and food security solutions for SDG 2.' },
  { icon: Droplets, label: 'Clean Water & Sanitation',     desc: 'Engineer water quality monitoring, conservation systems, and sanitation access solutions targeting SDG 6.' },
  { icon: Sun,      label: 'Renewable Energy',             desc: 'Create smart grid management, solar/wind optimization, and affordable clean energy access platforms for SDG 7.' },
  { icon: Recycle,  label: 'Zero Waste & Circular Economy', desc: 'Design waste reduction systems, plastic tracking, recycling optimization, and circular supply chains for SDG 12.' },
  { icon: Globe,    label: 'Biodiversity & Ecosystems',    desc: 'Protect wildlife, forests, and marine ecosystems through data-driven conservation tools aligned with SDG 15.' },
  { icon: Wind,     label: 'Air Quality & Pollution',      desc: 'Tackle air and soil pollution with real-time sensing, emission analytics, and remediation platforms for SDG 3 & 11.' },
  { icon: TreePine, label: 'Forest & Land Management',     desc: 'Prevent deforestation, track land use change, and build reforestation intelligence tools for SDG 15 & 13.' },
]

const sdgs = [
  { n:  1, name: 'No Poverty',                            color: '#E5243B', desc: 'End poverty in all its forms everywhere by 2030.' },
  { n:  2, name: 'Zero Hunger',                           color: '#DDA63A', desc: 'End hunger and ensure access to safe, nutritious food for all.' },
  { n:  3, name: 'Good Health & Well-being',              color: '#4C9F38', desc: 'Ensure healthy lives and promote well-being for all at all ages.' },
  { n:  4, name: 'Quality Education',                     color: '#C5192D', desc: 'Ensure inclusive, equitable quality education and lifelong learning.' },
  { n:  5, name: 'Gender Equality',                       color: '#FF3A21', desc: 'Achieve gender equality and empower all women and girls.' },
  { n:  6, name: 'Clean Water & Sanitation',              color: '#26BDE2', desc: 'Ensure availability and sustainable management of water for all.' },
  { n:  7, name: 'Affordable & Clean Energy',             color: '#FCC30B', desc: 'Ensure access to affordable, reliable, sustainable clean energy.' },
  { n:  8, name: 'Decent Work & Economic Growth',         color: '#A21942', desc: 'Promote sustained, inclusive and sustainable economic growth.' },
  { n:  9, name: 'Industry, Innovation & Infrastructure', color: '#FD6925', desc: 'Build resilient infrastructure and foster innovation.' },
  { n: 10, name: 'Reduced Inequalities',                  color: '#DD1367', desc: 'Reduce inequality within and among countries.' },
  { n: 11, name: 'Sustainable Cities & Communities',      color: '#FD9D24', desc: 'Make cities inclusive, safe, resilient and sustainable.' },
  { n: 12, name: 'Responsible Consumption',               color: '#BF8B2E', desc: 'Ensure sustainable consumption and production patterns.' },
  { n: 13, name: 'Climate Action',                        color: '#3F7E44', desc: 'Take urgent action to combat climate change and its impacts.' },
  { n: 14, name: 'Life Below Water',                      color: '#0A97D9', desc: 'Conserve and sustainably use oceans and marine resources.' },
  { n: 15, name: 'Life on Land',                          color: '#56C02B', desc: 'Protect, restore and promote sustainable use of ecosystems.' },
  { n: 16, name: 'Peace, Justice & Institutions',         color: '#00689D', desc: 'Promote peaceful, inclusive societies and strong institutions.' },
  { n: 17, name: 'Partnerships for the Goals',            color: '#19486A', desc: 'Strengthen global partnerships for sustainable development.' },
]

function SdgTile({ n, name, desc, color, index }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: (index % 6) * 0.04 }}
      className="group relative rounded-xl overflow-hidden cursor-default"
      style={{ background: color }}
    >
      {/* Scrim */}
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.22)' }} />
      {/* Hover highlight */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ background: 'rgba(255,255,255,0.08)', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.35)' }}
      />
      <div className="relative z-10 flex flex-col h-full p-4 sm:p-5" style={{ minHeight: 160 }}>
        {/* Number */}
        <span className="text-[28px] sm:text-[32px] font-black text-white leading-none tracking-tight">
          {String(n).padStart(2, '0')}
        </span>
        {/* Name */}
        <span className="mt-2 text-[12px] sm:text-[13px] font-bold text-white leading-snug">
          {name}
        </span>
        {/* Desc */}
        <span className="mt-2 text-[10.5px] sm:text-[11px] text-white/70 leading-relaxed">
          {desc}
        </span>
      </div>
    </motion.div>
  )
}

function TrackCard({ icon: Icon, label, desc, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.07 }}
      whileHover={{ y: -3, transition: { duration: 0.25 } }}
      className="group relative rounded-2xl p-5 sm:p-6
        dark:bg-d-surface/20 bg-l-bg/60
        dark:border-d-accent/15 border-l-secondary/25 border
        backdrop-blur-sm cursor-default
        transition-all duration-300
        dark:hover:bg-d-surface/40 hover:bg-l-accent/20
        dark:hover:border-d-highlight/25 hover:border-l-text/30
        dark:hover:shadow-[0_0_24px_rgba(47,47,228,0.12)] hover:shadow-[0_4px_24px_rgba(53,88,114,0.12)]"
    >
      {/* Icon */}
      <div className="w-10 h-10 sm:w-11 sm:h-11 mb-4 rounded-xl flex items-center justify-center
        dark:bg-d-accent/20 bg-l-accent/35
        dark:border-d-accent/30 border-l-secondary/40 border
        group-hover:scale-105 transition-transform duration-300">
        <Icon
          size={18}
          className="dark:text-l-accent text-l-text transition-colors duration-300
            dark:group-hover:text-white group-hover:text-l-text"
          strokeWidth={1.8}
        />
      </div>

      <h3 className="text-sm sm:text-base font-semibold mb-2 dark:text-white text-l-text leading-tight">
        {label}
      </h3>
      <p className="text-xs sm:text-sm leading-relaxed dark:text-white/50 text-l-text/60">
        {desc}
      </p>
    </motion.div>
  )
}

export default function Tracks() {
  const { dark } = useTheme()
  const blobColor = dark
    ? 'radial-gradient(circle, rgba(22,46,147,0.10) 0%, transparent 70%)'
    : 'radial-gradient(circle, rgba(156,213,255,0.06) 0%, transparent 70%)'

  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' })

  return (
    <section id="tracks" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 right-0"
          style={{
            width: 'clamp(240px, 45vw, 580px)',
            height: 'clamp(240px, 45vw, 580px)',
            borderRadius: '50%',
            background: blobColor,
            filter: 'blur(60px)',
            transform: 'translate(30%, -30%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14 sm:mb-16"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] rounded-full mb-4
            dark:bg-d-surface/60 bg-l-accent/30
            dark:border-d-accent/30 border-l-secondary/40 border
            dark:text-l-accent text-l-text/80">
            Problem Statements
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 dark:text-white text-l-text">
            8 Tracks. One Planet.
          </h2>
          <p className="text-base sm:text-lg max-w-xl mx-auto dark:text-white/55 text-l-text/65 font-light">
            Every problem statement is rooted in sustainability, agriculture, and
            environmental impact — build for the Earth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {tracks.map((track, i) => (
            <TrackCard key={track.label} {...track} index={i} />
          ))}
        </div>

        {/* Bottom CTA hint */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-10 text-sm dark:text-white/40 text-l-text/50"
        >
          All tracks open to teams of 1–4 members &nbsp;·&nbsp; Interdisciplinary encouraged
        </motion.p>

        {/* ── 17 UN SDGs ── */}
        <div className="mt-20">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center mb-8"
          >
            <div
              className="w-6 h-0.5 rounded-full mb-4"
              style={{ background: 'linear-gradient(90deg, #E5243B, #FCC30B, #56C02B, #0A97D9, #19486A)' }}
            />
            <h3 className="text-lg sm:text-xl font-bold tracking-tight dark:text-white text-l-text">
              The 17 Global Goals
            </h3>
            <p className="text-xs mt-1.5 dark:text-white/40 text-l-text/50 tracking-wide uppercase font-medium">
              United Nations · Sustainable Development Goals · Agenda 2030
            </p>
          </motion.div>

          {/* SDG Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {sdgs.map(({ n, name, desc, color }, i) => (
              <SdgTile key={n} n={n} name={name} desc={desc} color={color} index={i} />
            ))}
          </div>

          <p className="text-center mt-5 text-[11px] dark:text-white/30 text-l-text/40 tracking-wide">
            Aurora '26 problem statements are rooted in the UN Sustainable Development Goals
          </p>
        </div>
      </div>
    </section>
  )
}
