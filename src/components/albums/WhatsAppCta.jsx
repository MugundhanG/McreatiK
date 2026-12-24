import React from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { ALBUMS_WHATSAPP_MESSAGE } from '../../data/albums'
import { getWhatsAppHref } from '../../utils/whatsapp'

export default function WhatsAppCta({ className = '', iconOnly = false }) {
  return (
    <a
      href={getWhatsAppHref(ALBUMS_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => window.gtag?.('event', 'generate_lead', { form_name: 'albums_whatsapp' })}
      aria-label={iconOnly ? 'Chat on WhatsApp' : undefined}
      className={`inline-flex items-center justify-center gap-2.5 whitespace-nowrap ${iconOnly ? 'rounded-full' : 'rounded-md'} bg-[#25D366] font-medium text-[#0B2E18] transition-colors hover:bg-[#1FBF5B] ${className}`}
    >
      <FaWhatsapp className={iconOnly ? 'h-6 w-6' : 'h-5 w-5'} aria-hidden="true" />{!iconOnly && ' Chat on WhatsApp'}
    </a>
  )
}
