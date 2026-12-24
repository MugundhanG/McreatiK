/* ============================================
   Footer Component — Studios
   ============================================ */

import React, { memo } from 'react'
import { Link } from 'react-router-dom'
import { FiInstagram, FiLinkedin, FiTwitter, FiFacebook, FiYoutube } from 'react-icons/fi'
import { STUDIOS_NAV_LINKS, SOCIAL_LINKS, STUDIOS_INSTAGRAM_URL } from '../../utils/constants'
import OtherServicesLinks from '../layout/OtherServicesLinks'
import { otherServices } from '../../utils/departments'
import studiosLogo from '../../assets/studios-logo-light-bg.webp'

const ICON_MAP = {
  instagram: FiInstagram,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  facebook: FiFacebook,
  youtube: FiYoutube,
}

/* Studios only shows Instagram for now (Facebook/YouTube to be added
   later) — filtered here rather than removed from the shared SOCIAL_LINKS
   list, since Tech's footer still uses them. Studios' Instagram also points
   at its own account, not the shared Tech one. */
const HIDDEN_SOCIALS = ['linkedin', 'twitter', 'facebook', 'youtube']
const STUDIOS_HREF_OVERRIDES = { instagram: STUDIOS_INSTAGRAM_URL }

const StudiosFooter = memo(function StudiosFooter() {
  const year = new Date().getFullYear()
  const visibleSocials = SOCIAL_LINKS.filter(({ icon }) => !HIDDEN_SOCIALS.includes(icon)).map((link) => ({
    ...link,
    href: STUDIOS_HREF_OVERRIDES[link.icon] ?? link.href,
  }))

  return (
    <footer className="relative bg-[#F3EEE3] border-t border-black/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-24">
        <div className="flex flex-col sm:flex-row justify-between gap-10 mb-12">
          <div>
            <Link to="/" className="flex items-center mb-4">
              <img src={studiosLogo} alt="McreatiK Studios" className="h-11 w-auto object-contain" />
            </Link>
            <p className="font-body text-[#6B6153] text-sm leading-relaxed max-w-sm">
              Photography for portraits, weddings, and events.
            </p>

            <nav className="flex flex-wrap gap-x-6 gap-y-2 mt-5">
              {STUDIOS_NAV_LINKS.map(({ label, href }) => (
                <Link key={label} to={href} className="font-body text-[#6B6153] hover:text-[#C9971F] text-sm transition-colors">
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-display italic text-[#1C1710] mb-3">Contact</h4>
            <ul className="space-y-2.5 text-sm font-body text-[#6B6153]">
              <li><a href="mailto:connect@mcreatik.com" className="hover:text-[#C9971F] transition-colors">connect@mcreatik.com</a></li>
              <li><a href="tel:+919952758545" className="hover:text-[#C9971F] transition-colors">+91 9952 758545</a></li>
              <li>Based in Chennai, serving Tamil Nadu &amp; nearby states</li>
            </ul>
            <div className="flex gap-3 mt-4">
              {visibleSocials.map(({ label, href, icon }) => {
                const Icon = ICON_MAP[icon]
                return (
                  <a
                    key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center text-[#6B6153] hover:text-[#C9971F] hover:border-[#C9971F]/40 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <OtherServicesLinks group={otherServices('/studios')} className="mb-6 font-body text-[#1C1710]" linkClassName="text-[#6B6153] hover:text-[#C9971F]" />

        <div className="border-t border-black/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-5 sm:pr-20">
          <p className="font-mono-label text-[11px] uppercase text-[#A89A88]">&copy; {year} McreatiK Studios</p>
          <div className="flex gap-6 text-sm font-body text-[#6B6153]">
            <Link to="/privacy" className="hover:text-[#C9971F] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#C9971F] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
})

export default StudiosFooter
