/* One page for the page-flip library: a half of a 3:1 sheet, both halves
   stacked (phones), or blank paper. The hero adds a soft mirror below. */
import React, { forwardRef } from 'react'

/** Left or right half of a 3:1 picture, filling its box. */
function Half({ side, className = '', style, ...img }) {
  return (
    <div className={`absolute inset-x-0 overflow-hidden ${className}`} style={style}>
      <img {...img} className="absolute top-0 h-full w-[200%] max-w-none" style={{ left: side === 'left' ? 0 : '-100%' }} />
    </div>
  )
}

const AlbumPage = forwardRef(function AlbumPage({ src, alt, sides, half, rest = 0, mirror, first = false, paper = 'bg-(--deep)' }, ref) {
  const end = sides.length * half
  return (
    <div ref={ref} className={`overflow-hidden ${paper}`}>
      {src && sides.map((side, i) => (
        <Half
          key={side}
          side={side}
          src={src}
          alt={alt && `${alt}, ${side} page`}
          fetchPriority={first && mirror ? 'high' : undefined}
          style={{ top: i * half, height: half }}
        />
      ))}
      {/* 1px up, so no seam shows where the mirror starts. An uploaded sheet has no ready-blurred
          twin: it is blurred here, over a sharp copy that fills in the blur's faded edges. */}
      {src && rest > 0 && (mirror === src ? ['', 'blur-md'] : ['']).map((blur) => (
        <Half key={blur} side={sides.at(-1)} src={mirror} alt="" className={`-scale-y-100 ${blur}`} style={{ top: end - 1, height: Math.max(rest + 1, half) }} />
      ))}
      {rest > 0 && <div aria-hidden="true" className="album-page-fade absolute inset-x-0 bottom-0" style={{ top: end - half * 0.1 }} />}
      {sides.length === 1 && <div aria-hidden="true" className={`absolute inset-0 album-page-${sides[0]}`} />}
    </div>
  )
})

export default AlbumPage
