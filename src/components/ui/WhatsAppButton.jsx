/* ============================================
   WhatsAppButton
   Fixed floating chat button, bottom-right on
   every route. Opens a wa.me chat with a
   pre-filled inquiry message. On /albums it asks
   about albums, shows its label on phones, and
   waits there until the hero's own button is gone.
   ============================================ */

import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa'
import { getWhatsAppHref } from '../../utils/whatsapp'
import { ALBUMS_PATH, ALBUMS_WHATSAPP_MESSAGE } from '../../data/albums'

const PREFILL_MESSAGE = "Hi McreatiK, I'd like to know more about your services."

function handleClick() {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', { form_name: 'whatsapp_button' })
  }
}

const WhatsAppButton = () => {
  const onAlbums = useLocation().pathname.startsWith(ALBUMS_PATH)
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    if (!onAlbums) return undefined
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [onAlbums])

  return (
  <a
    href={getWhatsAppHref(onAlbums ? ALBUMS_WHATSAPP_MESSAGE : PREFILL_MESSAGE)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with McreatiK on WhatsApp"
    onClick={handleClick}
    className={`fixed bottom-5 right-4 sm:right-6 z-40 flex items-center justify-center h-14 rounded-full bg-[#25D366] shadow-lg shadow-black/30 hover:scale-105 transition-all duration-300 ${onAlbums && !pastHero ? 'invisible translate-y-24' : ''} ${onAlbums ? 'gap-2 px-5 text-[#0B2E18] sm:w-14 sm:px-0 sm:text-white' : 'w-14 text-white'}`}
  >
    <FaWhatsapp className="w-7 h-7" />
    {onAlbums && <span className="font-semibold sm:hidden">Chat on WhatsApp</span>}
  </a>
  )
}

export default WhatsAppButton
