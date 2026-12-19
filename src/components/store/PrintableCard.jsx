/* ============================================
   PrintableCard and BundleCard
   One printable on the storefront, priced in the
   currency the visitor picked. Each has a single
   buy button (Topmate for INR, Etsy for USD) and a
   quiet link to pay in the other currency, so the
   choice is never more than one click away but the
   card only asks one question.
   ============================================ */

import { FiExternalLink } from 'react-icons/fi'
import { CURRENCIES, formatPrice, bundleSaving } from '../../data/storeProducts'

const OTHER = { INR: 'USD', USD: 'INR' }
const TEST_ID = { INR: 'buy-inr', USD: 'buy-usd' }

function SpecList({ specs }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Details">
      {specs.map((spec) => (
        <li key={spec} className="rounded-md bg-[#F1F0F6] px-2 py-1 text-xs font-medium text-[#3E4057]">
          {spec}
        </li>
      ))}
    </ul>
  )
}

function BuyActions({ product, currency }) {
  const price = product.prices[currency]
  const other = OTHER[currency]
  const otherPrice = product.prices[other]

  return (
    <div className="flex flex-col gap-2.5">
      <a
        href={price.href}
        target="_blank"
        rel="noopener noreferrer"
        data-testid={TEST_ID[currency]}
        aria-label={`Buy ${product.name} for ${formatPrice(currency, price.amount)} on ${CURRENCIES[currency].checkout}`}
        className="store-focus inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1A1C33] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2B2E52]"
      >
        Buy now
        <FiExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
      </a>
      <a
        href={otherPrice.href}
        target="_blank"
        rel="noopener noreferrer"
        data-testid={TEST_ID[other]}
        className="store-focus self-center rounded text-xs text-[#55576B] underline decoration-[#55576B]/40 underline-offset-4 hover:text-[#1A1C33]"
      >
        {CURRENCIES[other].otherLabel} ({formatPrice(other, otherPrice.amount)})
      </a>
    </div>
  )
}

function PriceLine({ product, currency, children }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="font-display text-2xl font-bold tracking-tight text-[#1A1C33]">
        {formatPrice(currency, product.prices[currency].amount)}
      </span>
      {children ?? <span className="text-xs text-[#55576B]">Checkout on {CURRENCIES[currency].checkout}</span>}
    </div>
  )
}

export default function PrintableCard({ product, currency }) {
  return (
    <article className="flex flex-col">
      <div className="overflow-hidden rounded-[10px] border border-[#1A1C33]/10 bg-white">
        <img src={product.image} alt={`${product.name} preview`} loading="lazy" width="640" height="640" className="aspect-square w-full object-cover" />
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="font-display text-[17px] font-semibold leading-snug text-[#1A1C33]">{product.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#55576B]">{product.description}</p>
        <SpecList specs={product.specs} />
        <div className="mt-auto space-y-3 pt-5">
          <PriceLine product={product} currency={currency} />
          <BuyActions product={product} currency={currency} />
        </div>
      </div>
    </article>
  )
}

export function BundleCard({ collection, product, currency }) {
  const { parts, separately, saving } = bundleSaving(collection, product, currency)

  return (
    <article className="grid overflow-hidden rounded-2xl border border-[#1A1C33]/10 bg-white md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="bg-[#F1F0F6]">
        <img src={product.image} alt={`${product.name} preview`} loading="lazy" width="640" height="640" className="aspect-square h-full w-full object-cover" />
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <p className="text-sm font-semibold text-[var(--store-accent-text)]">Bundle of {parts.length}, best value</p>
        <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-[#1A1C33] sm:text-[1.75rem]">
          {product.name}
        </h3>
        <p className="mt-2 max-w-[52ch] leading-relaxed text-[#55576B]">{product.description}</p>

        <h4 className="mt-6 text-sm font-semibold text-[#1A1C33]">What&apos;s inside</h4>
        <ul className="mt-2 divide-y divide-[#1A1C33]/10 border-y border-[#1A1C33]/10 text-sm">
          {parts.map((part) => (
            <li key={part.id} className="flex items-center justify-between gap-4 py-2.5">
              <span className="text-[#1A1C33]">{part.shortName}</span>
              <span className="whitespace-nowrap text-[#55576B]">{formatPrice(currency, part.prices[currency].amount)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-end">
            <div>
              <PriceLine product={product} currency={currency}>
                <span />
              </PriceLine>
              <p className="mt-1 text-sm text-[#55576B]">
                <span className="line-through">{formatPrice(currency, separately)}</span> bought separately.{' '}
                <span className="font-semibold text-[#8A5F12]">You save {formatPrice(currency, saving)}.</span>
              </p>
            </div>
            <BuyActions product={product} currency={currency} />
          </div>
        </div>
      </div>
    </article>
  )
}
