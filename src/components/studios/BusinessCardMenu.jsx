/* ============================================
   BusinessCardMenu — McreatiK Studios
   Lets visitors grab the studio's business card:
   the card as a PDF or image, or a vCard that
   saves the contact straight into their phone.
   BusinessCardButton sits in the Studios About
   section, under the founding story. (It used to
   be a navbar button plus a floating button on
   phones; both were replaced by this one.)
   Files live in public/studios/.
   ============================================ */

import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiCreditCard, FiDownload, FiImage, FiUserPlus } from 'react-icons/fi'

const MENU_TITLE = 'Download our digital business card'

const CARD_OPTIONS = [
  {
    label: 'Business card (PDF)',
    hint: 'Front & back, print-ready',
    href: '/studios/mcreatik-studios-business-card.pdf',
    download: 'McreatiK-Studios-Business-Card.pdf',
    icon: FiDownload,
  },
  {
    label: 'Business card (image)',
    hint: 'Easy to share on WhatsApp',
    href: '/studios/mcreatik-studios-business-card.jpg',
    download: 'McreatiK-Studios-Business-Card.jpg',
    icon: FiImage,
  },
  {
    label: 'Save contact',
    hint: 'Add us to your phone contacts',
    href: '/studios/mcreatik-studios.vcf',
    download: 'McreatiK-Studios.vcf',
    icon: FiUserPlus,
  },
]

function trackDownload(label) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'file_download', { file_name: label, link_text: 'Studios business card' })
  }
}

function useDismiss(open, setOpen, ref) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open, setOpen, ref])
}

function CardOptions({ onPick }) {
  return (
    <ul className="space-y-0.5">
      {CARD_OPTIONS.map(({ label, hint, href, download, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            download={download}
            onClick={() => {
              trackDownload(label)
              onPick()
            }}
            className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-[#C9971F]/10 focus-visible:bg-[#C9971F]/10 focus-visible:outline-none"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C9971F]/12 text-[#9C7414] transition-colors group-hover:bg-[#C9971F] group-hover:text-white">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0 text-left">
              <span className="block font-body text-sm font-semibold text-[#1C1710]">{label}</span>
              <span className="block font-body text-xs text-[#6B6153]">{hint}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

const panelMotion = {
  initial: { opacity: 0, y: -6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.18, ease: 'easeOut' },
}

/* In the About section, under the founding story: a button that opens
   the card options just below it. */
export function BusinessCardButton() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useDismiss(open, setOpen, ref)

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#C9971F]/50 px-4 py-2.5 text-sm font-semibold text-[#9C7414] transition-colors hover:border-[#C9971F] hover:bg-[#C9971F]/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9971F]"
      >
        <FiCreditCard className="h-4 w-4" aria-hidden="true" />
        Digital Business Card
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            {...panelMotion}
            className="absolute left-0 top-full z-30 mt-3 w-[min(18rem,calc(100vw-2.5rem))] rounded-2xl border border-black/10 bg-[#FAF7F0] p-2 shadow-xl shadow-black/15"
          >
            <p className="px-3 pt-1.5 pb-1 font-mono-label text-[10px] uppercase tracking-wide text-[#9C7414]">
              {MENU_TITLE}
            </p>
            <CardOptions onPick={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
