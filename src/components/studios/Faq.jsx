/* ============================================
   FAQ — Studios
   Plain questions and answers about the studio.
   The same text feeds the page's FAQPage
   structured data (src/seo/structuredData.js).
   ============================================ */

import React, { memo } from 'react'
import { STUDIOS_FAQ } from '../../data/studiosFaq'

const StudiosFaq = memo(function StudiosFaq() {
  return (
    <section id="faq" className="bg-[#FAF7F0] py-20 lg:py-28 scroll-mt-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono-label text-xs uppercase text-[#C9971F] mb-5">Questions</p>
        <h2 className="font-display italic text-3xl sm:text-4xl text-[#1C1710] leading-snug mb-10">
          About McreatiK Studios
        </h2>
        <div className="divide-y divide-[#1C1710]/10 border-y border-[#1C1710]/10">
          {STUDIOS_FAQ.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-body text-lg font-medium text-[#1C1710]">
                {question}
                <span aria-hidden="true" className="text-[#C9971F] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 font-body leading-relaxed text-[#6B6153]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
})

export default StudiosFaq
