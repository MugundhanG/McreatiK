/* ============================================
   AlbumsShell — header and footer for /albums.
   Its own menu, plus the way to every other part
   of McreatiK (switcher on top, list below).
   ============================================ */

import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { FiAperture, FiChevronDown, FiMenu, FiX } from 'react-icons/fi'
import NavDropdown from '../layout/NavDropdown'
import WhatsAppCta from './WhatsAppCta'
import { ALBUMS_PATH } from '../../data/albums'
import { DEPARTMENTS } from '../../utils/departments'
import { EMAIL, PHONE, PHONE_E164 } from '../../seo/routes'
import mkMark from '../../assets/mcreatik-mk-mark.webp'
import logoDark from '../../assets/mcreatik-logo-dark-bg.webp'

const LINKS = [
  { label: 'Our work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'How it works', href: '#how' },
  { label: 'FAQ', href: '#faq' },
]

const FAMILY = [
  { label: 'McreatiK Studios', href: '/studios', text: 'Wedding and event photography in Chennai' },
  { label: 'McreatiK Tech', href: '/tech', text: 'Websites for growing businesses' },
  { label: 'Instant Memories', href: '/instant-memories', text: 'Live QR photo galleries for events' },
  { label: 'McreatiK Digital Store', href: '/store', text: 'Ready-made digital products' },
]

const SERVICES = {
  label: 'Our other services',
  items: [
    ...DEPARTMENTS.map(({ fullName, path, icon }) => ({ label: fullName, href: path, icon })),
    { label: 'Instant Memories', href: '/instant-memories', icon: FiAperture },
  ].map((item) => ({ ...item, description: FAMILY.find((f) => f.href === item.href)?.text })),
}

/** The menu link of the section now crossing the middle of the screen. */
function useCurrentSection() {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => setCurrent((c) => {
        const href = `#${e.target.id}`
        if (e.isIntersecting) return href
        return c === href ? '' : c
      })),
      { rootMargin: '-45% 0px -54% 0px' }
    )
    LINKS.forEach(({ href }) => { const el = document.querySelector(href); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  return current
}

function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const current = useCurrentSection()
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (e) => e.key === 'Escape' && setOpen(false)
    document.documentElement.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.documentElement.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-30 border-b border-(--ink)/15 bg-(--ground)/95 backdrop-blur-md">
      <div className="album-wrap flex h-16 items-center justify-between gap-4 sm:h-20 xl:gap-6">
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <Link to="/" aria-label="McreatiK home" className="flex min-h-11 items-center"><img src={mkMark} alt="" width="700" height="444" className="h-7 w-auto brightness-75 saturate-150 sm:h-8" /></Link>
          <Link to={ALBUMS_PATH} className="flex min-h-11 items-center gap-1.5 whitespace-nowrap px-1 sm:gap-2">
            <span className="font-display text-lg font-semibold leading-none sm:text-xl">McreatiK</span>{' '}
            <span className="font-['Pinyon_Script',cursive] text-[2.1rem] leading-none sm:text-[2.4rem]">Albums</span>
          </Link>
        </div>
        <nav aria-label="McreatiK Albums" className="hidden gap-4 whitespace-nowrap text-[15px] lg:flex xl:gap-8">
          {LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-current={current === href ? 'true' : undefined}
              className="relative py-3 transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-(--accent) after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current]:after:scale-x-100"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex xl:gap-5">
          <NavDropdown
            variant="albums"
            group={SERVICES}
            isOpen={servicesOpen}
            onOpen={() => setServicesOpen(true)}
            onClose={() => setServicesOpen(false)}
          />
          <WhatsAppCta className="px-5 py-2.5 text-sm" />
        </div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center lg:hidden">
          {open ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
        </button>
      </div>
      <motion.div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-(--accent)" style={{ scaleX: scrollYProgress }} />
      <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="absolute max-h-[calc(100dvh-4rem)] overflow-y-auto inset-x-0 top-full border-y border-(--ink)/15 bg-(--ground) px-5 pb-7 pt-3 shadow-xl shadow-black/30 lg:hidden">
          <nav aria-label="McreatiK Albums">
            {LINKS.map(({ label, href }) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-(--ink)/15 py-3.5 text-lg">{label}</a>
            ))}
          </nav>
          <details className="album-faq group">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-lg [&::-webkit-details-marker]:hidden">
              {SERVICES.label}
              <FiChevronDown className="h-5 w-5 text-(--accent) transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="grid gap-2 pb-1 sm:grid-cols-2">
              {SERVICES.items.map(({ label, href, icon: Icon }) => (
                <li key={href}>
                  <Link to={href} className="flex min-h-12 items-center album-dark gap-3 rounded-md bg-(--band) px-4 font-medium">
                    <Icon className="h-4 w-4 shrink-0 text-(--accent)" aria-hidden="true" /> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  )
}

function Footer() {
  return (
    <footer className="album-dark bg-(--deep) text-(--muted)">
      <div className="album-wrap pb-28 pt-16 sm:pb-10 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[4fr_5fr_3fr]">
          <div>
            <img src={logoDark} alt="McreatiK" width="272" height="200" loading="lazy" className="h-20 w-auto" />
            <p className="mt-6 font-display text-xl text-(--ink)">McreatiK Albums</p>
            <p className="mt-2 max-w-[34ch] text-sm leading-relaxed">Album design for photography studios in Chennai and across India.</p>
          </div>
          <div>
            <h2 className="font-display text-lg text-(--ink)">{SERVICES.label}</h2>
            <ul className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {FAMILY.map(({ label, href, text }) => (
                <li key={href}>
                  <Link to={href} className="inline-flex min-h-11 items-center font-medium text-(--accent) hover:underline">{label}</Link>
                  <p className="text-sm leading-relaxed">{text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg text-(--ink)">Contact</h2>
            <ul className="mt-4 text-sm">
              <li><a href={`tel:${PHONE_E164}`} className="inline-flex min-h-11 items-center hover:text-(--accent)">{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center hover:text-(--accent)">{EMAIL}</a></li>
              <li className="py-3">Chennai, Tamil Nadu</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm sm:flex-row sm:justify-between sm:pr-20">
          <p>Powered by <Link to="/" className="inline-block py-3 text-(--accent) hover:underline">McreatiK</Link></p>
          <div className="flex gap-6">
            <Link to="/privacy" className="py-3 hover:text-(--accent)">Privacy Policy</Link>
            <Link to="/terms" className="py-3 hover:text-(--accent)">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function AlbumsShell({ children }) {
  return (
    <div className="theme-albums min-h-screen w-full overflow-x-clip font-body">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-(--button) focus:px-5 focus:py-3 focus:text-(--on-button)">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
    </div>
  )
}
