/* A blank sheet that turns over to show its design, with the hero's page-flip.
   It waits until the picture has loaded and a good part of it is on screen.
   The book exists only while it turns; after that this is a plain picture. */
import React, { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import HTMLFlipBook from 'react-pageflip'
import AlbumPage from './AlbumPage'

const PAPER = 'bg-(--raised)'

function TurningSheet({ src, width, delay, onDone }) {
  const bookRef = useRef(null)
  const half = width / 3 // the library turns small books faster, so flippingTime evens that out

  useEffect(() => {
    const timer = setTimeout(() => bookRef.current?.pageFlip()?.flipNext(), 80 + delay * 1000)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <HTMLFlipBook ref={bookRef} width={width / 2} height={half} size="fixed" flippingTime={900 * Math.max(1, 1000 / width)} useMouseEvents={false} maxShadowOpacity={0.5} onFlip={onDone}>
      <AlbumPage sides={['left']} half={half} paper={PAPER} />
      <AlbumPage sides={['right']} half={half} paper={PAPER} />
      <AlbumPage sides={['left']} half={half} paper={PAPER} src={src} alt="" />
      <AlbumPage sides={['right']} half={half} paper={PAPER} src={src} alt="" />
    </HTMLFlipBook>
  )
}

export default function OpenSheet({ src, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const [ready, setReady] = useState(false)
  const [done, setDone] = useState(false)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    if (inView && ready) setWidth(ref.current.clientWidth)
  }, [inView, ready])

  return (
    <span ref={ref} className="relative block">
      <span className="block overflow-hidden">
        <img src={src} alt="" width="1800" height="600" loading="lazy" decoding="async" onLoad={() => setReady(true)} onError={() => setReady(true)} className={className} />
      </span>
      {!reduce && !done && (
        <span className={`pointer-events-none absolute inset-0 block ${width ? '' : PAPER}`}>
          {width > 0 && <TurningSheet src={src} width={width} delay={delay} onDone={() => setDone(true)} />}
        </span>
      )}
    </span>
  )
}
