import { Zap } from 'lucide-react'

const footerLinks = {
  Explore: [
    { label: 'About Aurora 26', href: '#about'    },
    { label: 'Events',          href: '#events'   },
    { label: 'Tracks & SDGs',   href: '#tracks'   },
    { label: 'Timeline',        href: '#timeline' },
    { label: 'FAQ',             href: '#faq'      },
  ],
  Participate: [
    { label: 'Register Now',    href: '#register' },
  ],
  Resources: [
    { label: 'Rules & Code of Conduct', href: '#' },
  ],
}

export default function Footer() {
  const handleNav = (href) => {
    if (href.startsWith('#') && href.length > 1) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative border-t dark:border-d-accent/12 border-l-secondary/20 overflow-hidden">
      {/* Subtle top fade */}
      <div className="absolute inset-x-0 top-0 h-px
        dark:bg-gradient-to-r bg-gradient-to-r
        dark:from-transparent dark:via-d-highlight/30 dark:to-transparent
        from-transparent via-l-secondary/40 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">

        {/* Top row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 sm:gap-8 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4 w-fit">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center
                dark:bg-d-highlight/20 bg-l-text/10
                dark:border-d-highlight/40 border-l-text/30 border">
                <Zap size={16} className="dark:text-d-highlight text-l-text" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-lg dark:text-white text-l-text">
                AURORA<span className="dark:text-d-highlight text-l-secondary font-extrabold">26</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed dark:text-white/50 text-l-text/60 max-w-[260px] mb-6">
              4 events. 2 days. April 29–30, 2026. Build innovations aligned with the UN Sustainable Development Goals.
            </p>

          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] mb-4
                dark:text-white/35 text-l-text/45">
                {group}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <button
                      onClick={() => handleNav(href)}
                      className="text-sm dark:text-white/55 text-l-text/60
                        dark:hover:text-white hover:text-l-text
                        transition-colors duration-200"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="dark:border-d-accent/10 border-l-secondary/15 border-t mb-6" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-0 items-center justify-between">
          <p className="text-xs dark:text-white/35 text-l-text/45 text-center sm:text-left">
            © 2026 DotEco. All rights reserved. &nbsp;·&nbsp; Aurora 26 &nbsp;·&nbsp; April 29–30, 2026
          </p>
          <div className="flex items-center gap-4">
            {['Privacy Policy', 'Code of Conduct'].map((item) => (
              <button key={item} className="text-xs dark:text-white/35 text-l-text/40
                dark:hover:text-white/60 hover:text-l-text/65 transition-colors duration-200">
                {item}
              </button>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}
