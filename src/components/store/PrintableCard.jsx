/* ============================================
   PrintableCard
   One printable on the storefront. It has two buy
   buttons rather than an Add to Cart: rupees via
   Topmate for buyers in India, dollars via Etsy for
   everyone else. `preferInr` (worked out once by the
   catalog page from the visitor's time zone) only
   decides which of the two is the filled, primary
   button; both are always shown.
   ============================================ */

import { motion } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'

function formatInr(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

function formatUsd(amount) {
  return `$${amount.toFixed(2)}`
}

const PRIMARY_BTN =
  'inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--store-accent)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--store-accent-hover)]'
const SECONDARY_BTN =
  'inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#17151f]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#17151f] transition-colors hover:border-[var(--store-accent)]'

export default function PrintableCard({ product, preferInr = true, index = 0 }) {
  const { name, description, highlight, image, inr, usd } = product

  const inrButton = (
    <a
      key="inr"
      href={inr.href}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="buy-inr"
      className={preferInr ? PRIMARY_BTN : SECONDARY_BTN}
    >
      Buy {formatInr(inr.price)} · India
      <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  )
  const usdButton = (
    <a
      key="usd"
      href={usd.href}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="buy-usd"
      className={preferInr ? SECONDARY_BTN : PRIMARY_BTN}
    >
      Buy {formatUsd(usd.price)} on Etsy
      <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  )

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: Math.min(index, 8) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="card-store flex flex-col overflow-hidden"
    >
      <div className="relative aspect-square overflow-hidden bg-[var(--store-accent-soft)]">
        <img src={image} alt={name} loading="lazy" width="640" height="640" className="h-full w-full object-cover" />
        {highlight ? (
          <span className="absolute left-3 top-3 rounded-full bg-[#17151f] px-2.5 py-1 text-xs font-semibold text-white">
            {highlight}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-[#17151f]">{name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-[#4b4a55]">{description}</p>
        <p className="mt-3 text-sm text-[#17151f]">
          <span className="font-bold">{formatInr(inr.price)}</span>
          {inr.compareAt ? <span className="ml-1.5 text-[#4b4a55] line-through">{formatInr(inr.compareAt)}</span> : null}
          <span className="mx-2 text-[#17151f]/30">|</span>
          <span className="font-bold">{formatUsd(usd.price)}</span>
        </p>
        <div className="mt-auto flex flex-col gap-2 pt-4">
          {preferInr ? [inrButton, usdButton] : [usdButton, inrButton]}
        </div>
      </div>
    </motion.article>
  )
}
