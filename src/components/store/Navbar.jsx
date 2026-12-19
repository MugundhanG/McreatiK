/* ============================================
   Navbar Component — Store
   McreatiK logo + "Digital Store" (links to the
   store's own front page), a "McreatiK home" button
   back to the main site, and the department
   switcher. There's no Log In link: printables are
   bought on Topmate or Etsy, so most visitors never
   need an account here. A customer who is already
   signed in (from buying a template on McreatiK's
   own checkout) still sees their cart and Log Out.
   ============================================ */

import React, { memo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHome } from 'react-icons/fi'
import DepartmentSwitcher from '../ui/DepartmentSwitcher'
import mcreatikLogo from '../../assets/mcreatik-logo-light-bg-nav.webp'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

const StoreNavbar = memo(function StoreNavbar() {
  const { customer, loading, logout } = useAuth()
  const { itemCount } = useCart()

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40 border-b border-[#0A1128]/10 bg-[#f8f7fb]/90 backdrop-blur-xl"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link to="/store" className="store-focus shrink-0 inline-flex items-center gap-3 rounded" aria-label="McreatiK Digital Store">
          <img src={mcreatikLogo} alt="" width="163" height="120" className="h-10 w-auto" />
          <span className="hidden h-6 w-px bg-[#0A1128]/15 sm:block" aria-hidden="true" />
          <span className="hidden sm:inline font-display font-semibold text-lg text-[#0A1128]">Digital Store</span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          {!loading && (
            customer ? (
              <div className="flex items-center gap-3 text-sm">
                <span className="hidden lg:inline text-[#17151f]/70">Hi, {customer.name}</span>
                <Link
                  to="/store/cart"
                  aria-label={`Cart, ${itemCount} item${itemCount === 1 ? '' : 's'}`}
                  className="relative font-semibold hover:underline text-[var(--store-accent-text)]"
                >
                  Cart
                  {itemCount > 0 && (
                    <motion.span
                      key={itemCount}
                      initial={{ scale: 0.6 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', bounce: 0.5, duration: 0.4 }}
                      className="absolute -top-2 -right-3 flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[11px] font-bold text-white bg-[#17151f]"
                    >
                      {itemCount}
                    </motion.span>
                  )}
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="hidden sm:inline font-semibold hover:underline text-[var(--store-accent-text)]"
                >
                  Log Out
                </button>
              </div>
            ) : null
          )}
          <Link
            to="/"
            className="store-focus inline-flex items-center gap-1.5 rounded-full border border-[#0A1128]/15 bg-white px-3.5 py-1.5 text-sm font-semibold text-[#0A1128] transition-colors hover:border-[#0A1128]/40"
          >
            <FiHome className="h-4 w-4" aria-hidden="true" />
            <span className="sm:hidden">Home</span>
            <span className="hidden sm:inline">McreatiK home</span>
          </Link>
          {/* Full pills (with labels) at sm+ fit comfortably; below that, the
              auth cluster alone already claims most of a 375px row, so the
              compact icon-only variant (already built for exactly this) keeps
              the switcher usable instead of pushing off the right edge.
              DepartmentSwitcher hardcodes "inline-flex" as a base class, and
              Tailwind v4 orders generated CSS by first-appearance in scanned
              source rather than a fixed category order - so a bare
              "hidden sm:inline-flex" isn't guaranteed to win against it. The
              `!` important-modifier forces the override regardless of
              generation order. */}
          <DepartmentSwitcher className="!hidden sm:!inline-flex text-[#17151f]/70 bg-white/70" />
          <DepartmentSwitcher compact className="sm:!hidden text-[#17151f]/70 bg-white/70" />
        </div>
      </div>
    </motion.header>
  )
})

export default StoreNavbar
