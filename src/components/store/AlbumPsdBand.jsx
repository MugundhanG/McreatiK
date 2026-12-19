/* ============================================
   AlbumPsdBand
   Album PSDs aren't for sale yet, so this is an
   enquiry, not a product: it collects interest on
   WhatsApp without listing something that doesn't
   exist. The drawing is an open album spread built
   from plain boxes, so no stock photo is needed.
   ============================================ */

import { FiMessageCircle } from 'react-icons/fi'
import { getWhatsAppHref } from '../../utils/whatsapp'
import { ALBUM_PSD_ENQUIRY_MESSAGE } from '../../data/storeProducts'

function SpreadDrawing() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[380px]">
      <div className="grid grid-cols-2 gap-[3px] rounded-md bg-white/10 p-[3px] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)]">
        <div className="grid aspect-[4/5] grid-rows-[2fr_1fr] gap-2 rounded-sm bg-[#F4F3F8] p-3">
          <div className="rounded-[2px] bg-[#C9C6DA]" />
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-[2px] bg-[#DAD7E8]" />
            <div className="rounded-[2px] bg-[#DAD7E8]" />
          </div>
        </div>
        <div className="flex aspect-[4/5] flex-col justify-between rounded-sm bg-[#F4F3F8] p-3">
          <div className="h-[58%] rounded-[2px] bg-[#C9C6DA]" />
          <div className="space-y-1.5">
            <div className="h-1.5 w-2/3 rounded bg-[#B5B1CC]" />
            <div className="h-1.5 w-1/2 rounded bg-[#DAD7E8]" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AlbumPsdBand() {
  return (
    <section id="album-templates" aria-labelledby="album-templates-title" className="scroll-mt-32">
      <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-[#1A1C33] px-6 py-10 text-white sm:px-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:py-14">
        <div>
          <span className="inline-block rounded-full border border-white/25 px-3 py-1 text-xs font-medium text-white/80">
            Coming soon
          </span>
          <h2 id="album-templates-title" className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Wedding album PSD templates
          </h2>
          <p className="mt-4 max-w-[50ch] leading-relaxed text-white/75">
            Ready-made album layouts for Photoshop that make album design easier for photographers and editors. Drop in
            your photos, adjust and send the album to print. Made by the team that designs McreatiK Studios&apos;
            wedding albums.
          </p>
          <a
            href={getWhatsAppHref(ALBUM_PSD_ENQUIRY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="store-focus-light mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1A1C33] transition-colors hover:bg-[#E9E7F5]"
          >
            <FiMessageCircle className="h-4 w-4" aria-hidden="true" />
            Get notified on WhatsApp
          </a>
        </div>
        <SpreadDrawing />
      </div>
    </section>
  )
}
