/* ============================================
   StoreFaq
   The four things people ask before buying a
   printable. Native <details>, so it opens with
   the keyboard and works without JavaScript.
   ============================================ */

import { FiPlus } from 'react-icons/fi'
import { STORE_FAQ } from '../../data/storeProducts'

export default function StoreFaq() {
  return (
    <section aria-labelledby="store-faq-title" className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
      <div>
        <h2 id="store-faq-title" className="font-display text-2xl font-bold tracking-tight text-[#1A1C33] sm:text-3xl">
          Before you buy
        </h2>
        <p className="mt-3 max-w-[34ch] text-[#55576B] leading-relaxed">
          Something else on your mind? Email{' '}
          <a href="mailto:connect@mcreatik.com" className="store-focus rounded font-medium text-[var(--store-accent-text)] underline underline-offset-4">
            connect@mcreatik.com
          </a>{' '}
          and we&apos;ll help.
        </p>
      </div>
      <div className="divide-y divide-[#1A1C33]/10 border-y border-[#1A1C33]/10">
        {STORE_FAQ.map(({ q, a }) => (
          <details key={q} className="group">
            <summary className="store-focus flex cursor-pointer list-none items-center justify-between gap-6 rounded py-5 font-medium text-[#1A1C33] [&::-webkit-details-marker]:hidden">
              {q}
              <FiPlus className="h-4 w-4 shrink-0 text-[#55576B] transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="max-w-[62ch] pb-5 leading-relaxed text-[#55576B]">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
