/* ============================================
   AlbumBook
   The hero: an open album that fills the screen,
   turned with the same page-flip library as the
   Studios albums. The design is always complete,
   edge to edge from the top; a soft mirror of the
   sheet carries its colours down to the bottom,
   where the text sits on a dark fade.

   spread: both pages side by side (wide screens)
   stack:  left page above right page (phones)
   single: one page at a time (upright tablets)

   One page turns by itself once, to show it can.
   Reduced motion: no self-turn, pages just swap.
   ============================================ */

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import HTMLFlipBook from 'react-pageflip'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import AlbumPage from './AlbumPage'

const SIDES = ['left', 'right']
const modeFor = ({ width, height }) => {
  if (width > height) return 'spread'
  return width < 640 ? 'stack' : 'single'
}
const fileFor = (src, mode) => (mode === 'stack' ? src.replace('.webp', '-s.webp') : src)

export default function AlbumBook({ sheets, children }) {
  const reduce = useReducedMotion()
  const boxRef = useRef(null)
  const bookRef = useRef(null)
  const [box, setBox] = useState({ width: 1200, height: 700 })
  const [at, setAt] = useState(0) // in sheets; .5 is a right page shown alone
  const mode = modeFor(box)
  const perSheet = mode === 'stack' ? 1 : 2
  const pageWidth = mode === 'spread' ? box.width / 2 : box.width
  const sheet = Math.floor(at)
  const last = sheets.length - (mode === 'single' ? 0.5 : 1)

  useLayoutEffect(() => {
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = boxRef.current
      if (width && height) setBox((b) => (b.width === width && b.height === height ? b : { width, height }))
    }
    measure()
    let timer
    const onResize = () => { clearTimeout(timer); timer = setTimeout(measure, 150) }
    window.addEventListener('resize', onResize)
    return () => { clearTimeout(timer); window.removeEventListener('resize', onResize) }
  }, [])

  // The library re-reads the whole book when its children change, so keep them stable.
  const pages = useMemo(() => {
    const half = Math.round(pageWidth / 1.5)
    const groups = mode === 'stack' ? [SIDES] : SIDES.map((side) => [side])
    const rest = box.height - groups[0].length * half
    return sheets.flatMap(({ src, alt }, i) => groups.map((sides) => (
      <AlbumPage key={src + sides} src={fileFor(src, mode)} mirror={src.replace('.webp', '-b.webp')} alt={alt} sides={sides} half={half} rest={rest} first={i === 0} />
    )))
  }, [sheets, mode, pageWidth, box.height])

  const go = (forward) => {
    const flip = bookRef.current?.pageFlip()
    if (reduce) {
      if (forward) flip?.turnToNextPage()
      else flip?.turnToPrevPage()
    } else if (forward) flip?.flipNext()
    else flip?.flipPrev()
  }

  // Hidden pages do not load their picture, so fetch the next sheet early.
  useEffect(() => {
    const next = sheets[sheet + 1]
    if (next) [fileFor(next.src, mode), next.src.replace('.webp', '-b.webp')].forEach((src) => { new Image().src = src })
  }, [sheet, sheets, mode])

  useEffect(() => {
    if (reduce || at > 0) return undefined
    const timer = setTimeout(() => {
      if (window.scrollY < 80) bookRef.current?.pageFlip()?.flipNext()
    }, 3000)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per visit
  }, [reduce])

  return (
    <div ref={boxRef} className="album-hero album-dark relative overflow-hidden bg-(--deep)">
      <div className="absolute inset-0">
        <HTMLFlipBook
          key={`${box.width}x${box.height}`}
          ref={bookRef}
          width={pageWidth}
          height={box.height}
          size="fixed"
          startPage={sheet * perSheet}
          useMouseEvents={!reduce}
          maxShadowOpacity={0.5}
          onFlip={(e) => setAt(e.data / perSheet)}
        >
          {pages}
        </HTMLFlipBook>
      </div>
      <div className="album-hero-text pointer-events-none absolute inset-x-0 bottom-0 z-10 pb-6 pt-16">
        <div className="album-wrap flex flex-wrap items-center gap-x-5 gap-y-4 lg:flex-nowrap lg:gap-8 [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          {children}
          <div className="flex shrink-0 items-center gap-3">
            <button type="button" onClick={() => go(false)} disabled={at === 0} aria-label="Previous page" className="album-turn"><FiChevronLeft className="h-5 w-5" /></button>
            <p aria-live="polite" className="min-w-24 text-center text-sm">Sheet {sheet + 1} of {sheets.length}</p>
            <button type="button" onClick={() => go(true)} disabled={at >= last} aria-label="Next page" className="album-turn"><FiChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
    </div>
  )
}
