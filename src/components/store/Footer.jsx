/* ============================================
   Footer Component — Store
   Minimal footer for the Store department, matching
   Tech/Studios' bottom-bar layout: wordmark + copyright,
   under the links to our other services. Deliberately still minimal even
   with the catalog live - this department sells a small,
   flat product list, not enough distinct sections yet to
   warrant a Tech/Studios-style multi-column footer.
   ============================================ */

import React, { memo } from 'react'
import { Link } from 'react-router-dom'
import OtherServicesLinks from '../layout/OtherServicesLinks'
import { otherServices } from '../../utils/departments'

const StoreFooter = memo(function StoreFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-[#f3f1f9] border-t border-[#17151f]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <OtherServicesLinks group={otherServices('/store')} className="mb-6 border-b border-[#17151f]/10 pb-6 text-[#17151f]" linkClassName="text-[#17151f]/70 hover:text-[var(--store-accent-text)]" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="font-display font-bold text-base text-[var(--store-accent-text)]">
                McreatiK
              </span>
              <span className="font-display font-semibold text-base text-[#17151f]">Digital Store</span>
            </Link>
            <span className="text-[#17151f]/50 text-sm">&copy; {year}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link to="/store/refund-policy" className="text-sm text-[#17151f]/70 hover:text-[var(--store-accent-text)] transition-colors">
              Refund & Cancellation Policy
            </Link>
            <Link to="/privacy" className="text-sm text-[#17151f]/70 hover:text-[var(--store-accent-text)] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-[#17151f]/70 hover:text-[var(--store-accent-text)] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
})

export default StoreFooter
