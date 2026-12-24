/* ============================================
   What is McreatiK? — McreatiK (home)
   A bento grid instead of a text block:
   - an intro tile with the one-line thesis;
   - a Tech tile — a browser window that
     scrolls through a real website concept,
     faster and tilting forward on hover;
   - a Studios tile — a real photograph with a
     slow push-in, deeper on hover;
   - an Albums tile — an album turning its pages;
   - an Instant Memories tile — a phone where
     new photos keep arriving;
   - a Digital Store tile — printables that fan
     out, wider on hover;
   - Mission and Vision tiles.
   Tiles wipe in one after another and lean
   toward the cursor (Tilt). Carries id="about"
   (navbar "About") and the grid has
   id="explore" (the hero's Explore button).
   ============================================ */

import React, { memo } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowRight, FiTarget, FiCompass } from 'react-icons/fi'
import { DEMO_CONCEPTS } from '../../data/demoConcepts'
import { RevealText, Tilt } from '../motion'
import { LivePhone } from '../instant-memories/Phones'
import AlbumTurn from './AlbumTurn'
import mkMark from '../../assets/mcreatik-mk-mark.webp'
import weddingRings from '../../assets/studios-hero/wedding-rings.webp'

const EASE = [0.22, 1, 0.36, 1]
const TECH_DEMO = DEMO_CONCEPTS.find((d) => d.slug === 'interior-aalaya')

const TECH_CHIPS = ['Websites', 'Redesigns', 'Landing pages', 'Logo & branding', 'SEO']
const STUDIOS_CHIPS = ['Weddings', 'Pre & post wedding', 'Portraits', 'Events']
const ALBUM_CHIPS = ['Wedding albums', 'Birthday albums', 'Creative sheets', 'Print-ready files']
const STORE_CHIPS = ['Planners', 'Party games', 'Gift tags']

/* Back to front; the hover classes spread the fan wider. */
const PRINTABLES = [
  { src: '/store/ny-planner.webp', rotate: -10, x: '-52%', hover: 'group-hover:-translate-x-4 group-hover:-rotate-3' },
  { src: '/store/xmas-party-games.webp', rotate: 9, x: '52%', hover: 'group-hover:translate-x-4 group-hover:rotate-3' },
  { src: '/store/ny-party-games.webp', rotate: -1.5, x: '0%', hover: 'group-hover:-translate-y-3' },
]

/* Wrapper that wipes a tile up out of a mask, staggered by `order` */
function TileReveal({ order = 0, className = '', children }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, clipPath: 'inset(12% 0% 0% 0% round 20px)' }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 20px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay: order * 0.1, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

function Chips({ items, accent }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((c) => (
        <li
          key={c}
          className="rounded-full border px-3 py-1 text-xs font-medium text-white/85 backdrop-blur-sm"
          style={{ borderColor: `${accent}55`, backgroundColor: `${accent}14` }}
        >
          {c}
        </li>
      ))}
    </ul>
  )
}

/* The Albums, Instant Memories and Store tiles: words in front, `children` is the moving picture. */
function ServiceTile({ order, className, to, ground, accent, kicker, title, text, chips, cta, copyClassName = '', children }) {
  return (
    <TileReveal order={order} className={className}>
      <Tilt max={4} className="h-full rounded-[20px]" wrapperClassName="h-full">
        <Link
          to={to}
          className="group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[20px] border border-white/10 p-7 sm:p-8"
          style={{ background: ground }}
        >
          <div className={`relative z-10 ${copyClassName}`}>
            <p className="font-mono-label text-xs uppercase tracking-[0.18em]" style={{ color: accent }}>{kicker}</p>
            <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">{title}</h3>
            {text && <p className="mt-2 text-sm text-white/75">{text}</p>}
            {chips && <Chips items={chips} accent={accent} />}
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: accent }}>
              {cta} <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
          {children}
        </Link>
      </Tilt>
    </TileReveal>
  )
}

function PrintableFan() {
  const reduce = useReducedMotion()
  return (
    <motion.div
      aria-hidden="true"
      className="relative mx-auto mt-8 aspect-square w-32 sm:absolute sm:right-[17%] sm:top-1/2 sm:mt-0 sm:w-40 sm:-translate-y-1/2"
      initial={reduce ? false : 'stacked'}
      whileInView="fanned"
      viewport={{ once: true, amount: 0.6 }}
    >
      {PRINTABLES.map(({ src, rotate, x, hover }, i) => (
        <motion.div
          key={src}
          className="absolute inset-0"
          variants={{ stacked: { rotate: 0, x: '0%' }, fanned: { rotate, x } }}
          transition={{ duration: 0.9, delay: 0.3 + i * 0.1, ease: EASE }}
        >
          <img
            src={src}
            alt=""
            width="640"
            height="640"
            loading="lazy"
            className={`h-full w-full rounded-[3px] bg-white object-cover shadow-2xl shadow-black/50 transition-transform duration-500 ease-out motion-reduce:!transform-none ${hover}`}
          />
        </motion.div>
      ))}
    </motion.div>
  )
}

const WhatIsMcreatik = memo(function WhatIsMcreatik() {
  return (
    <section id="about" className="relative py-24 lg:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="explore" className="grid scroll-mt-24 grid-cols-1 gap-4 lg:grid-cols-6 lg:auto-rows-[minmax(0,auto)]">

          {/* ===== Intro ===== */}
          <TileReveal order={0} className="lg:col-span-2 lg:row-span-2">
            <div className="relative h-full overflow-hidden rounded-[20px] border border-white/10 bg-[#0F1838] p-7 sm:p-8">
              <img
                src={mkMark}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-12 w-64 opacity-[0.07]"
              />
              <span className="inline-block rounded-full border border-[#D8AE55]/25 bg-[#D8AE55]/10 px-3.5 py-1 font-mono-label text-[11px] uppercase text-[#D8AE55]">
                What is McreatiK?
              </span>
              <RevealText
                as="h2"
                text="One brand. Five businesses."
                accent={['Five', 'businesses.']}
                accentClassName="text-[#D8AE55]"
                className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#F4F2EA] sm:text-5xl"
              />
              <p className="mt-5 text-[15px] leading-relaxed text-[#A9B0CB]">
                Your website one week, your wedding photos the next.
              </p>
              <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-[#A9B0CB]">
                <li><span className="text-white">McreatiK Tech</span> builds websites for businesses.</li>
                <li><span className="text-white">McreatiK Studios</span> photographs weddings and events.</li>
                <li><span className="text-white">McreatiK Albums</span> designs albums for photography studios.</li>
                <li><span className="text-white">Instant Memories</span> puts event photos on every guest&apos;s phone.</li>
                <li><span className="text-white">Digital Store</span> has printables to download today.</li>
              </ul>
              <p className="mt-5 text-[15px] leading-relaxed text-[#A9B0CB]">
                One place to talk to about all of it, held to the same standard.
              </p>
            </div>
          </TileReveal>

          {/* ===== Tech ===== */}
          <TileReveal order={1} className="lg:col-span-4">
            <Tilt max={4} className="h-full rounded-[20px]" wrapperClassName="h-full">
              <Link
                to="/tech"
                className="group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[linear-gradient(140deg,#1a2470_0%,#0F1838_60%)] p-7 sm:p-8"
              >
                <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#5B5FEF]/30 blur-[90px] transition-opacity duration-500 group-hover:opacity-100 opacity-60" />

                {/* Browser — scrolls a real concept; faster + tilts forward on hover */}
                {TECH_DEMO && (
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-8 right-[-8%] hidden w-[52%] rotate-[-5deg] overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl shadow-black/50 transition-transform duration-700 ease-out group-hover:-translate-y-3 group-hover:rotate-[-2deg] sm:block"
                  >
                    <div className="flex items-center gap-1.5 border-b border-stone-200 bg-stone-100 px-3 py-2">
                      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                      <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                      <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                    </div>
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <img
                        src={TECH_DEMO.desktopShot}
                        alt=""
                        loading="lazy"
                        className="absolute inset-x-0 top-0 w-full transition-transform duration-[9000ms] ease-in-out group-hover:-translate-y-[55%] group-hover:duration-[5000ms] motion-reduce:!translate-y-0"
                      />
                    </div>
                  </div>
                )}

                <div className="relative max-w-[30ch] sm:max-w-[46%]">
                  <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#8C9BFF]">McreatiK Tech · Remote, worldwide</p>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                    Websites that make a business look credible
                  </h3>
                </div>
                <div className="relative mt-auto pt-6 sm:max-w-[46%]">
                  <Chips items={TECH_CHIPS} accent="#8C9BFF" />
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C9BFF]">
                    Explore Tech <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Tilt>
          </TileReveal>

          {/* ===== Studios ===== */}
          <TileReveal order={2} className="lg:col-span-4">
            <Tilt max={4} className="h-full rounded-[20px]" wrapperClassName="h-full">
              <Link
                to="/studios"
                className="group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[20px] border border-white/10 p-7 sm:p-8"
              >
                <img
                  src={weddingRings}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full scale-105 object-cover transition-transform duration-[2500ms] ease-out group-hover:scale-[1.15] motion-reduce:!scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A1128]/95 via-[#0A1128]/70 to-[#0A1128]/10" />
                <div className="film-grain opacity-50" />

                <div className="relative max-w-[30ch] sm:max-w-[50%]">
                  <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#D8AE55]">McreatiK Studios · Chennai</p>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                    Photographs worth keeping
                  </h3>
                  <p className="mt-2 text-sm text-white/70">Serving Tamil Nadu &amp; nearby states.</p>
                </div>
                <div className="relative mt-auto pt-6 sm:max-w-[60%]">
                  <Chips items={STUDIOS_CHIPS} accent="#D8AE55" />
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D8AE55]">
                    Explore Studios <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Tilt>
          </TileReveal>

          <ServiceTile
            order={0}
            className="lg:col-span-4"
            to="/albums"
            ground="linear-gradient(140deg, #6B1149 0%, #2E041E 70%)"
            accent="#E9B7CF"
            kicker="McreatiK Albums · For studios"
            title="You capture. We design."
            chips={ALBUM_CHIPS}
            cta="Explore Albums"
            copyClassName="sm:max-w-[44%]"
          >
            <AlbumTurn className="mt-8 sm:absolute sm:right-8 sm:top-1/2 sm:mt-0 sm:w-[48%] sm:-translate-y-1/2" />
          </ServiceTile>

          <ServiceTile
            order={1}
            className="lg:col-span-2 lg:row-span-2"
            to="/instant-memories"
            ground="linear-gradient(160deg, #2A2F37 0%, #16191E 60%)"
            accent="#FF8A7E"
            kicker="Instant Memories"
            title="Photos on every guest’s phone, live"
            text="Guests scan a QR code. No app needed."
            cta="Explore Instant Memories"
          >
            <div aria-hidden="true" className="relative mx-auto mt-8 h-72 w-52 transition-transform duration-700 ease-out group-hover:-translate-y-3 motion-reduce:!translate-y-0 lg:h-0 lg:flex-1">
              <LivePhone />
            </div>
          </ServiceTile>

          <ServiceTile
            order={2}
            className="lg:col-span-4"
            to="/store"
            ground="linear-gradient(140deg, #3A3270 0%, #17142E 70%)"
            accent="#C3BBF7"
            kicker="McreatiK Digital Store"
            title="Printables to use today"
            chips={STORE_CHIPS}
            cta="Shop printables"
            copyClassName="sm:max-w-[44%]"
          >
            <PrintableFan />
          </ServiceTile>

          {/* ===== Mission / Vision ===== */}
          {[
            {
              icon: FiTarget,
              label: 'Our Mission',
              title: 'Turn ideas into meaningful experiences.',
              body: 'We bring technology and creativity together to create digital solutions and creative work that help people and businesses build, express and grow.',
            },
            {
              icon: FiCompass,
              label: 'Our Vision',
              title: 'The same bar, no matter what we build next.',
              body: "We want McreatiK to be a name people trust. Today, that's five businesses. Whatever comes next will have to meet the same standard.",
            },
          ].map(({ icon: Icon, label, title, body }, i) => (
            <TileReveal key={label} order={3 + i} className="lg:col-span-3">
              <div className="group h-full rounded-[20px] border border-white/10 bg-[#0F1838] p-7 transition-colors duration-300 hover:border-[#D8AE55]/40 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8AE55]/30 text-[#D8AE55] transition-transform duration-500 group-hover:rotate-[20deg]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#D8AE55]">{label}</p>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9B0CB]">{body}</p>
              </div>
            </TileReveal>
          ))}
        </div>
      </div>
    </section>
  )
})

export default WhatIsMcreatik
