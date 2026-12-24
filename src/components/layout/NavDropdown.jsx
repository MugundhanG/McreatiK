/* ============================================
   NavDropdown — navbar group menu for every McreatiK site
   A top-level nav item that opens a rich panel
   (icon, name, one-line description per link).
   Opens on hover (with a short close delay so a
   diagonal move into the panel doesn't close it)
   and on click/Enter for touch and keyboard.
   Escape closes and returns focus to the trigger;
   tabbing out of the group closes it too.
   ============================================ */

import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FiChevronDown } from 'react-icons/fi'

const CLOSE_DELAY_MS = 150

/* Per-site styling. `trigger` is a function of `transparent` (Studios'
   navbar sits over the hero photo on its home page). */
const VARIANTS = {
  tech: {
    trigger: () => ({
      base: 'text-sm font-semibold tracking-wide',
      on: 'text-[#1E4FD9]',
      off: 'text-stone-700 hover:text-[#1E4FD9]',
      line: 'bg-[#1E4FD9]',
    }),
    card: 'border-stone-200 bg-white',
    nub: 'border-stone-200 bg-white',
    row: 'hover:bg-[#1E4FD9]/[0.05] focus-visible:bg-[#1E4FD9]/[0.05]',
    tile: 'bg-[#1E4FD9]/10 text-[#1E4FD9] group-hover/item:bg-[#1E4FD9] group-focus-visible/item:bg-[#1E4FD9]',
    name: 'text-stone-800 group-hover/item:text-[#1E4FD9]',
    desc: 'text-stone-500',
  },
  studios: {
    trigger: (transparent) => ({
      base: 'font-body text-[13px] xl:text-sm',
      on: transparent ? 'text-white' : 'text-[#C9971F]',
      off: transparent ? 'text-white/90 hover:text-white' : 'text-[#4A4438] hover:text-[#C9971F]',
      line: transparent ? 'bg-white' : 'bg-[#C9971F]',
    }),
    card: 'border-black/5 bg-[#FAF7F0]',
    nub: 'border-black/5 bg-[#FAF7F0]',
    row: 'hover:bg-[#C9971F]/[0.07] focus-visible:bg-[#C9971F]/[0.07]',
    tile: 'bg-[#C9971F]/10 text-[#C9971F] group-hover/item:bg-[#C9971F] group-focus-visible/item:bg-[#C9971F]',
    name: 'font-body text-[#1C1710] group-hover/item:text-[#C9971F]',
    desc: 'font-body text-[#6B6153]',
  },
  albums: {
    trigger: () => ({
      base: 'min-h-11 text-[15px]',
      on: 'text-(--accent)',
      off: 'hover:text-(--accent)',
      line: 'bg-(--accent)',
    }),
    card: 'album-dark border-white/10 bg-(--band)',
    nub: 'border-white/10 bg-(--band)',
    row: 'hover:bg-(--ink)/10 focus-visible:bg-(--ink)/10',
    tile: 'bg-(--ink)/10 text-(--accent) group-hover/item:bg-(--button) group-hover/item:text-(--on-button)! group-focus-visible/item:bg-(--button) group-focus-visible/item:text-(--on-button)!',
    name: 'text-(--ink)',
    desc: 'text-(--muted)',
  },
  store: {
    trigger: () => ({
      base: 'min-h-11 text-sm font-semibold',
      on: 'text-[var(--store-accent-text)]',
      off: 'text-[#0A1128] hover:text-[var(--store-accent-text)]',
      line: 'bg-[var(--store-accent-text)]',
    }),
    card: 'border-[#0A1128]/10 bg-white',
    nub: 'border-[#0A1128]/10 bg-white',
    row: 'hover:bg-[#0A1128]/[0.05] focus-visible:bg-[#0A1128]/[0.05]',
    tile: 'bg-[#0A1128]/[0.07] text-[#0A1128] group-hover/item:bg-[#0A1128] group-focus-visible/item:bg-[#0A1128]',
    name: 'text-[#0A1128]',
    desc: 'text-[#17151f]/70',
  },
  memories: {
    trigger: () => ({
      base: 'font-body text-sm',
      on: 'text-[#0E1116]',
      off: 'text-[#4A505C] hover:text-[#0E1116]',
      line: 'bg-[#E5372B]',
    }),
    card: 'border-black/[0.07] bg-white',
    nub: 'border-black/[0.07] bg-white',
    row: 'hover:bg-[#0E1116]/[0.05] focus-visible:bg-[#0E1116]/[0.05]',
    tile: 'bg-[#E5372B]/10 text-[#C42A1F] group-hover/item:bg-[#E5372B] group-focus-visible/item:bg-[#E5372B]',
    name: 'font-body text-[#0E1116]',
    desc: 'font-body text-[#5B6270]',
  },
}

export default function NavDropdown({ group, isOpen, isActive, onOpen, onClose, variant = 'tech', transparent = false, alignRight = false }) {
  const v = VARIANTS[variant]
  const t = v.trigger(transparent)
  const triggerRef = useRef(null)
  const wrapperRef = useRef(null)
  const closeTimer = useRef(null)
  const panelId = `nav-panel-${group.label.toLowerCase().replace(/\s+/g, '-')}`

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }
  const scheduleClose = () => {
    cancelClose()
    closeTimer.current = setTimeout(onClose, CLOSE_DELAY_MS)
  }

  useEffect(() => cancelClose, [])

  useEffect(() => {
    if (!isOpen) return undefined
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        onClose()
        triggerRef.current?.focus()
      }
    }
    function onPointerDown(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [isOpen, onClose])

  function handleBlur(e) {
    // Focus moved somewhere outside this group (e.g. tabbed past the last link).
    if (wrapperRef.current && !wrapperRef.current.contains(e.relatedTarget)) onClose()
  }

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={() => {
        cancelClose()
        onOpen()
      }}
      onMouseLeave={scheduleClose}
      onBlur={handleBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => (isOpen ? onClose() : onOpen())}
        className={`group relative flex items-center gap-1 py-1.5 transition-colors duration-200 whitespace-nowrap cursor-pointer ${t.base} ${
          isOpen || isActive ? t.on : t.off
        }`}
      >
        {group.label}
        <FiChevronDown
          aria-hidden="true"
          className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
        <span
          className={`absolute left-0 -bottom-0.5 h-px ${t.line} transition-all duration-200 ${
            isActive ? 'w-full' : 'w-0 group-hover:w-full'
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            // pt-3 is an invisible hover bridge between the trigger and the card.
            className={`absolute top-full z-50 pt-3 ${alignRight ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}
          >
            <div className={`relative w-80 max-w-[calc(100vw-2rem)] rounded-2xl border p-2 shadow-xl shadow-stone-900/10 ${v.card}`}>
              <span
                aria-hidden="true"
                className={`absolute -top-1.5 h-3 w-3 rotate-45 ${alignRight ? 'right-10' : 'left-1/2 -translate-x-1/2'} border-l border-t ${v.nub}`}
              />
              <ul className="relative">
                {group.items.map(({ label, href, description, icon: Icon }) => (
                  <li key={label}>
                    <Link
                      to={href}
                      onClick={onClose}
                      className={`group/item flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors focus-visible:outline-none ${v.row}`}
                    >
                      <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors group-hover/item:text-white group-focus-visible/item:text-white ${v.tile}`}>
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className={`block text-sm font-semibold transition-colors ${v.name}`}>
                          {label}
                        </span>
                        <span className={`block text-xs leading-snug ${v.desc}`}>{description}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
