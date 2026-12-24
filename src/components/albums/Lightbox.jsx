/* The large view: one event's album, turned with the hero's page-flip.
   Native <dialog>: keeps focus inside, closes on Escape, returns focus. */
import React, { createContext, forwardRef, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import HTMLFlipBook from 'react-pageflip'
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi'
import AlbumPage from './AlbumPage'

// A full album is several MB: a page gets its picture when it is two sheets away.
// Through context, because new children would restart the book. Not loading="lazy":
// the library first lays out every page as visible, so the browser may load them all.
const OpenIndex = createContext(0)
const SheetPage = forwardRef(function SheetPage({ sheet, src, ...page }, ref) {
  return <AlbumPage ref={ref} {...page} src={sheet <= useContext(OpenIndex) + 2 ? src : undefined} />
})

/** Page size that fits the window: both pages side by side, or stacked on phones. */
function measure() {
  const { innerWidth: w, innerHeight: h } = window
  const stack = w < 640 && h > w
  if (stack) {
    const width = Math.floor(Math.min(w, (h - 130) * 0.75))
    return { stack, width, half: width / 1.5, height: width / 0.75 }
  }
  const half = Math.floor(Math.min(w * 0.94, (h - 130) * 3) / 3)
  return { stack, width: half * 1.5, half, height: half }
}

export default function Lightbox({ album: { title, sheets: spreads }, onClose }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const bookRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [size, setSize] = useState(measure)
  const { stack, width, half, height } = size
  const perSheet = stack ? 1 : 2

  // Before the book measures itself, so the dialog must already be open.
  useLayoutEffect(() => {
    ref.current.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [])

  useEffect(() => {
    const onResize = () => setSize(measure())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // The library re-reads the whole book when its children change, so keep them stable.
  const pages = useMemo(() => spreads.flatMap(({ src, alt }, i) => (stack ? [['left', 'right']] : [['left'], ['right']]).map((sides) => (
    <SheetPage key={src + sides} sheet={i} src={src} alt={alt} sides={sides} half={half} />
  ))), [spreads, stack, half])

  const step = (by) => {
    const flip = bookRef.current?.pageFlip()
    if (reduce) {
      if (by > 0) flip?.turnToNextPage()
      else flip?.turnToPrevPage()
    } else if (by > 0) flip?.flipNext()
    else flip?.flipPrev()
  }

  const button = 'flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white/15'
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current.close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}
      className="m-auto max-h-none max-w-none overflow-visible bg-transparent text-white backdrop:bg-[#22040F]/95"
    >
      <div className="mx-auto" style={{ width: stack ? width : width * 2, height }}>
        <OpenIndex.Provider value={index}>
        <HTMLFlipBook
          key={`${width}x${height}`}
          ref={bookRef}
          width={width}
          height={height}
          size="fixed"
          startPage={index * perSheet}
          useMouseEvents={!reduce}
          maxShadowOpacity={0.5}
          onFlip={(e) => setIndex(Math.floor(e.data / perSheet))}
        >
          {pages}
        </HTMLFlipBook>
        </OpenIndex.Provider>
      </div>
      <div className="mt-5 flex items-center justify-center gap-3 px-4 sm:gap-4">
        <button type="button" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous sheet" className={button}><FiChevronLeft className="h-5 w-5" /></button>
        <p aria-live="polite" className="min-w-0 flex-1 text-center text-sm sm:w-72 sm:flex-none">
          {title}<span className="block text-white/70">Sheet {index + 1} of {spreads.length}</span>
        </p>
        <button type="button" onClick={() => step(1)} disabled={index === spreads.length - 1} aria-label="Next sheet" className={button}><FiChevronRight className="h-5 w-5" /></button>
        <button type="button" onClick={() => ref.current.close()} aria-label="Close" className={button}><FiX className="h-5 w-5" /></button>
      </div>
    </dialog>
  )
}
