/* ============================================
   AlbumTurn — an open album that turns its own
   pages, for the Albums tile on the main page.
   Decorative: the real, usable album is on
   /albums. Still while off screen, and always
   still under reduced motion.
   ============================================ */

import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ALBUM_HERO_SHEETS } from '../../data/albums'

const SHEETS = ALBUM_HERO_SHEETS.map((sheet) => sheet.small)
const TURN_EVERY_MS = 3400

/* Each file is one whole sheet, so a page shows its left or right half. */
const half = (src, side) => ({ backgroundImage: `url(${src})`, backgroundSize: '200% 100%', backgroundPosition: side })

export default function AlbumTurn({ className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref)
  const reduce = useReducedMotion()
  const [turn, setTurn] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return undefined
    const timer = setInterval(() => { if (!document.hidden) setTurn((n) => n + 1) }, TURN_EVERY_MS)
    return () => clearInterval(timer)
  }, [inView, reduce])

  const open = SHEETS[turn % SHEETS.length]
  const before = turn ? SHEETS[(turn - 1) % SHEETS.length] : open

  return (
    <div ref={ref} aria-hidden="true" className={`[perspective:1600px] ${className}`}>
      <div className="relative aspect-[3/1] rounded-[3px] bg-[#2E041E] shadow-2xl shadow-black/50 [transform-style:preserve-3d]">
        <div className="absolute inset-y-0 left-0 w-1/2 rounded-l-[3px]" style={half(before, 'left')} />
        <div className="absolute inset-y-0 right-0 w-1/2 rounded-r-[3px]" style={half(open, 'right')} />
        {turn > 0 && (
          <motion.div
            key={turn}
            className="absolute inset-y-0 right-0 w-1/2 origin-left [transform-style:preserve-3d]"
            initial={{ rotateY: 0 }}
            animate={{ rotateY: -180 }}
            transition={{ duration: 1.3, ease: [0.45, 0.05, 0.3, 1] }}
          >
            <div className="absolute inset-0 rounded-r-[3px] [backface-visibility:hidden]" style={half(before, 'right')} />
            <div className="absolute inset-0 rounded-l-[3px] [backface-visibility:hidden] [transform:rotateY(180deg)]" style={half(open, 'left')} />
          </motion.div>
        )}
        <div className="album-gutter [transform:translateZ(1px)]" />
      </div>
      {/* Fetch the next sheet before its page turns */}
      {inView && <img src={SHEETS[(turn + 1) % SHEETS.length]} alt="" className="hidden" />}
    </div>
  )
}
