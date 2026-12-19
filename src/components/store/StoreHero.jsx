/* ============================================
   StoreHero
   The store's one memorable moment: three of the
   real printables laid out like sheets fresh off
   the printer, the front one framed by printer's
   crop marks. They fan out once on load (skipped
   for reduced motion); nothing else on the page
   animates on its own.
   ============================================ */

import { motion, useReducedMotion } from 'framer-motion'
import { FiDownload, FiPrinter, FiFileText } from 'react-icons/fi'

/* left/top are the sheet's centre, as a share of the stack's box, so the
   fan keeps its shape from a phone up to a wide screen. */
const SHEETS = [
  { src: '/store/ny-planner.webp', rotate: -9, left: 28, top: 53, z: 1 },
  { src: '/store/xmas-party-games.webp', rotate: 8, left: 72, top: 55, z: 2 },
  { src: '/store/ny-party-games.webp', rotate: -1.5, left: 50, top: 48, z: 3, front: true },
]

const FACTS = [
  { icon: FiDownload, text: 'Download straight after you pay' },
  { icon: FiPrinter, text: 'Print at home or at any print shop' },
  { icon: FiFileText, text: 'A4 and US Letter in every pack' },
]

/* Printer's trim marks: short lines just outside each corner of the sheet,
   lined up with its edges, the way a print proof is marked for cutting. */
function CropMarks() {
  const line = 'absolute bg-[#1A1C33]/45'
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className={`${line} -left-7 top-0 h-px w-4`} />
      <span className={`${line} -top-7 left-0 h-4 w-px`} />
      <span className={`${line} -right-7 top-0 h-px w-4`} />
      <span className={`${line} -top-7 right-0 h-4 w-px`} />
      <span className={`${line} -left-7 bottom-0 h-px w-4`} />
      <span className={`${line} -bottom-7 left-0 h-4 w-px`} />
      <span className={`${line} -right-7 bottom-0 h-px w-4`} />
      <span className={`${line} -bottom-7 right-0 h-4 w-px`} />
    </span>
  )
}

function SheetStack() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative mx-auto h-[300px] w-full max-w-[520px] sm:h-[400px]" aria-hidden="true">
      {SHEETS.map((sheet, i) => (
        <div
          key={sheet.src}
          className="absolute w-[46%] max-w-[250px] -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${sheet.left}%`, top: `${sheet.top}%`, zIndex: sheet.z }}
        >
          <motion.div
            className="relative"
            initial={reduceMotion ? false : { rotate: 0, y: 24, opacity: 0 }}
            animate={{ rotate: sheet.rotate, y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={sheet.src}
              alt=""
              width="640"
              height="640"
              className="block aspect-square w-full rounded-[3px] bg-white object-cover shadow-[0_1px_0_rgba(26,28,51,0.08),0_22px_40px_-18px_rgba(26,28,51,0.45)]"
            />
            {sheet.front ? <CropMarks /> : null}
          </motion.div>
        </div>
      ))}
    </div>
  )
}

export default function StoreHero({ onShop }) {
  return (
    <section className="grid items-center gap-12 pt-28 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8 lg:pt-36 lg:pb-20">
      <div>
        <p className="text-sm font-semibold text-[var(--store-accent-text)]">McreatiK Digital Store</p>
        <h1 className="mt-4 max-w-[15ch] font-display text-[2.5rem] font-extrabold leading-[1.03] tracking-[-0.025em] text-[#1A1C33] sm:text-[3.4rem]">
          Planners, printables and templates for the year you want.
        </h1>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-[#55576B]">
          Plan your year, host every festival, keep kids learning and finish client work faster. Designed in India,
          ready to download in rupees or US dollars.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onShop('new-year')}
            className="store-focus inline-flex items-center rounded-full bg-[#1A1C33] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2B2E52]"
          >
            Shop New Year 2027
          </button>
          <button
            type="button"
            onClick={() => onShop('christmas')}
            className="store-focus inline-flex items-center rounded-full border border-[#1A1C33]/20 bg-white px-6 py-3 text-sm font-semibold text-[#1A1C33] transition-colors hover:border-[#1A1C33]/50"
          >
            Shop Christmas
          </button>
        </div>
        <ul className="mt-10 grid gap-3 text-sm text-[#3E4057] sm:grid-cols-3 sm:gap-4">
          {FACTS.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-2.5">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--store-accent-text)]" aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
      <SheetStack />
    </section>
  )
}
