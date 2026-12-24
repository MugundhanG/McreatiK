/* ============================================
   AlbumsPage — /albums
   McreatiK Albums: album design for photography
   studios. The sheets are the design: real 3:1
   work everywhere, quiet type around it. Every
   button leads to one WhatsApp chat.
   Content lives in src/data/albums.js.
   ============================================ */

import React, { useEffect, useState } from 'react'
import { FiArrowRight, FiMaximize2, FiPlus } from 'react-icons/fi'
import AlbumBook from '../components/albums/AlbumBook'
import AlbumsShell from '../components/albums/AlbumsShell'
import EnquiryForm from '../components/albums/EnquiryForm'
import LaySheet from '../components/albums/LaySheet'
import Lightbox from '../components/albums/Lightbox'
import OpenSheet from '../components/albums/OpenSheet'
import { Magnetic, RevealText } from '../components/motion'
import WhatsAppCta from '../components/albums/WhatsAppCta'
import {
  ALBUM_CATEGORIES, ALBUM_MINIMUM, ALBUM_PAGE_PICTURES, ALBUM_PRICES, ALBUM_REASONS,
  ALBUM_SAMPLES, ALBUM_SIZES, ALBUM_STEPS, ALBUMS_FAQ, ALBUMS_PATH, toAlbum, toPagePictures,
} from '../data/albums'
import { seoFor } from '../seo/routes'
import { useScrollToHash } from '../hooks/useScrollToHash'
import { useSEO } from '../hooks/useSEO'
import { fetchAlbumPage, fetchAlbumSamples } from '../utils/cmsApi'
import { setFavicon } from '../utils/setFavicon'

const WRAP = 'album-wrap'
const H2 = 'font-display text-[clamp(1.625rem,2.6vw,2.25rem)] leading-[1.2] text-balance'
const SHEET = { width: 1800, height: 600, loading: 'lazy', decoding: 'async' }

/**
 * The admin's hero and "Why studios choose us" sheets, or null while we wait for them, so
 * visitors don't see one hero swapped for another. After two seconds the built-in ones stay.
 */
function usePagePictures() {
  const [pictures, setPictures] = useState(null)
  useEffect(() => {
    const settle = (next) => setPictures((current) => current ?? next)
    const timer = setTimeout(() => settle(ALBUM_PAGE_PICTURES), 2000)
    fetchAlbumPage().then(toPagePictures).then(settle, () => settle(ALBUM_PAGE_PICTURES))
    return () => clearTimeout(timer)
  }, [])
  return pictures
}

const NO_SHEETS = []

function Portfolio() {
  const [albums, setAlbums] = useState(ALBUM_SAMPLES)
  const [category, setCategory] = useState('All')
  const [opened, setOpened] = useState(null)
  const shown = category === 'All' ? albums : albums.filter((a) => a.category === category)

  useEffect(() => {
    fetchAlbumSamples().then((samples) => setAlbums(samples.map(toAlbum))).catch(() => {}) // keep the built-in albums
  }, [])

  return (
    <section id="work" className="scroll-mt-6 py-16 sm:py-24">
      <div className={WRAP}>
        <div className="flex flex-col gap-7 xl:flex-row xl:items-end xl:justify-between">
          <RevealText as="h2" text="Our work" className={H2} />
          <div role="group" aria-label="Filter by event" className="flex flex-wrap gap-2 sm:gap-2.5">
            {['All', ...ALBUM_CATEGORIES].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
                className="min-h-11 cursor-pointer whitespace-nowrap rounded-full border border-(--ink)/30 px-4 text-[15px] transition-colors hover:border-(--ink) aria-pressed:border-(--button) aria-pressed:bg-(--button) aria-pressed:text-(--on-button) sm:px-5"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-9 md:grid-cols-2 md:gap-y-12">
          {shown.map((album, i) => (
            <li key={`${category}${album.title}${album.sheets[0].src}`} className={i % 3 === 0 || (i % 3 === 1 && i === shown.length - 1) ? 'md:col-span-2' : ''}>
              <div>
                <button type="button" onClick={() => setOpened(album)} aria-label={`Open album: ${album.title}`} className="album-sheet group relative block w-full cursor-zoom-in">
                  <OpenSheet src={album.sheets[0].src} delay={i % 3 === 2 ? 0.2 : 0} className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none" />
                  <span aria-hidden="true" className="album-gutter" />
                  <span aria-hidden="true" className="absolute bottom-3 right-3 hidden h-11 w-11 items-center justify-center rounded-full bg-(--button) text-(--on-button) opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:flex"><FiMaximize2 className="h-4 w-4" /></span>
                </button>
                <h3 className="mt-4 text-lg font-semibold">{album.title}</h3>
                <p className="mt-1 text-[15px] text-(--muted)">{album.category} album, {album.sheets.length} {album.sheets.length === 1 ? 'sheet' : 'sheets'}</p>
              </div>
            </li>
          ))}
        </ul>
        {shown.length === 0 && (
          <div className="flex flex-col items-start gap-6 bg-(--raised) p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-lg font-semibold">{category} album samples are coming soon</h3>
              <p className="mt-3 max-w-[52ch] leading-relaxed text-(--muted)">We design these albums too. Send us your photos on WhatsApp and we will plan your sheets with you.</p>
            </div>
            <WhatsAppCta className="px-7 py-3.5" />
          </div>
        )}
      </div>
      {opened && <Lightbox album={opened} onClose={() => setOpened(null)} />}
    </section>
  )
}

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

function SheetSlider({ id, label, value, min, max, onChange }) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 font-medium">
        {label} <output htmlFor={id} className="text-lg font-semibold">{value}</output>
      </label>
      <input id={id} type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 h-11 w-full cursor-pointer accent-(--card-ink)" />
    </div>
  )
}

/** Every sheet at the Standard price; each creative one adds the difference. */
function Pricing() {
  const [sheets, setSheets] = useState(30)
  const [wanted, setWanted] = useState(5)
  const [standard, creative] = ALBUM_PRICES
  const extra = creative.price - standard.price
  const creatives = Math.min(wanted, sheets)
  const cost = sheets * standard.price + creatives * extra

  return (
    <section id="pricing" className="album-dark scroll-mt-6 bg-(--band) py-16 sm:py-24">
      <div className={WRAP}>
        <RevealText as="h2" text="Pricing" className={H2} />
        <p className="mt-3 text-(--muted)">Mix both kinds of sheet in one album and see what it costs.</p>
        <div className="mt-9 grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-12">
          <ul className="grid content-between gap-7">
            {ALBUM_PRICES.map(({ name, price, detail, src, alt }) => (
              <li key={name}>
                <img {...SHEET} src={src} alt={alt} className="block h-auto w-full" />
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div className="sm:flex sm:items-baseline sm:gap-3">
                    <h3 className="font-medium">{name}</h3>
                    <p className="text-sm text-(--muted)">{detail}</p>
                  </div>
                  <p className="whitespace-nowrap"><strong className="text-lg font-semibold">₹{price}</strong> <span className="text-sm text-(--muted)">per sheet</span></p>
                </div>
              </li>
            ))}
          </ul>

          <div className="album-slip flex flex-col bg-(--card) p-6 text-(--card-ink) sm:p-8">
            <div className="grid gap-3">
              <SheetSlider id="album-sheets" label="Total sheets" value={sheets} min={10} max={80} onChange={setSheets} />
              <SheetSlider id="album-creative" label="Creative sheets in the total" value={creatives} min={0} max={sheets} onChange={setWanted} />
            </div>
            <dl className="mt-4 border-t border-dashed border-(--card-ink)/35 pt-5">
              <div className="flex justify-between gap-4 text-(--card-muted)">
                <dt>{sheets} sheets × ₹{standard.price}</dt><dd>{rupees(sheets * standard.price)}</dd>
              </div>
              <div className="mt-2 flex justify-between gap-4 text-(--card-muted)">
                <dt>{creatives} creative × ₹{extra} extra</dt><dd>{rupees(creatives * extra)}</dd>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4" aria-live="polite">
                <dt className="font-medium">Album design</dt>
                <dd className="font-display text-3xl">{rupees(Math.max(cost, ALBUM_MINIMUM))}</dd>
              </div>
            </dl>
            <p className="mt-1 min-h-6 text-right text-sm text-(--card-muted)">{cost < ALBUM_MINIMUM && 'Minimum album price'}</p>
            <dl className="mt-auto divide-y divide-(--card-ink)/15 border-t border-(--card-ink)/15 pt-1 [&>div]:flex [&>div]:justify-between [&>div]:gap-4 [&>div]:py-3 [&_dd]:font-semibold">
              <div><dt>Your first album</dt><dd>20% off</dd></div>
              <div><dt>Rush, within 48 hours</dt><dd>+25%</dd></div>
              <div><dt>Minimum per album</dt><dd>{rupees(ALBUM_MINIMUM)}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Three reasons, each shown rather than told: the hours, one ceremony, the sizes. */
function Reasons({ sheets }) {
  const [fast, colour, print] = ALBUM_REASONS
  const title = 'text-lg font-semibold leading-snug'
  const text = 'mt-2 max-w-[52ch] leading-relaxed text-(--muted)'
  return (
    <section className="bg-(--raised) py-16 sm:py-24">
      <div className={WRAP}>
        <RevealText as="h2" text="Why studios choose us" className={H2} />
        <ul className="mt-9 grid gap-5 lg:grid-cols-2 lg:gap-6">
          <li className="lg:col-span-2">
            <LaySheet className="album-dark flex flex-col gap-6 bg-(--band) p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <h3 className={title}>{fast.title}</h3>
                <p className={text}>{fast.text}</p>
              </div>
              <p aria-hidden="true" className="flex shrink-0 items-baseline gap-2.5 font-display text-(--accent)">
                <span className="text-6xl leading-none">48</span><span className="text-xl text-(--ink)">hours</span>
              </p>
            </LaySheet>
          </li>
          <li>
            <LaySheet delay={0.1} className="h-full bg-(--card) p-6 sm:p-8">
              <h3 className={title}>{colour.title}</h3>
              <p className={text}>{colour.text}</p>
              <div aria-hidden="true" className="mt-7">
                {sheets.map((src, i) => (
                  <img key={src} {...SHEET} src={src} alt="" className="album-sheet relative h-auto w-[68%]" style={{ marginLeft: `${i * 16}%`, marginTop: i ? '-11%' : 0 }} />
                ))}
              </div>
            </LaySheet>
          </li>
          <li>
            <LaySheet delay={0.2} className="flex h-full flex-col bg-(--card) p-6 sm:p-8">
              <h3 className={title}>{print.title}</h3>
              <p className={text}>{print.text}</p>
              <ul className="mt-auto grid grid-cols-3 items-end gap-x-4 gap-y-6 pt-7 sm:gap-x-6">
                {ALBUM_SIZES.map(([height, width]) => (
                  <li key={`${height}x${width}`}>
                    <span aria-hidden="true" className="flex border border-(--accent) bg-(--raised)" style={{ width: `${(width / 36) * 100}%`, aspectRatio: `${width} / ${height}` }}><span className="m-auto h-full w-px bg-(--accent)/60" /></span>
                    <span className="mt-2.5 block text-sm font-medium">{height} × {width}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-(--muted)">Inches. Custom sizes too.</p>
            </LaySheet>
          </li>
        </ul>
      </div>
    </section>
  )
}

function AlbumsPage() {
  useSEO(seoFor(ALBUMS_PATH))
  useScrollToHash()
  const pictures = usePagePictures()

  useEffect(() => {
    setFavicon('/favicon-studios.png')
  }, [])

  return (
    <AlbumsShell>
      <section>
        <AlbumBook sheets={pictures?.hero ?? NO_SHEETS}>
          <div className="w-full lg:mr-auto lg:w-auto">
            <h1 className="font-display text-[clamp(1.875rem,3.4vw,3rem)] leading-[1.12]">
              <RevealText as="span" text="You capture." className="inline-block" animateOnMount />{' '}
              <RevealText as="span" text="We design." className="inline-block" animateOnMount delay={0.15} />
            </h1>
            <p className="mt-2 max-w-[46ch] leading-relaxed max-sm:text-[15px]">
              Album design for photography studios. Weddings, birthdays, baby showers and all events.{' '}
              <a href="#work" className="group inline-flex items-center gap-1.5 whitespace-nowrap py-1 text-sm font-medium text-(--accent) underline-offset-4 hover:underline">
                See our work <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </p>
          </div>
          <WhatsAppCta iconOnly className="h-11 w-11 shrink-0" />
        </AlbumBook>
      </section>

      <Portfolio />

      <Pricing />

      <section id="how" className="scroll-mt-6 py-16 sm:py-24">
        <div className={WRAP}>
          <RevealText as="h2" text="How it works" className={H2} />
          <ol className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {ALBUM_STEPS.map(({ title, text }, i) => (
              <li key={title} className="border-t border-(--ink)/25 pt-5">
                <span aria-hidden="true" className="font-semibold text-(--accent)">{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold leading-snug">{title}</h3>
                <p className="mt-2 leading-relaxed text-(--muted)">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="enquiry" className="album-dark scroll-mt-6 bg-(--band) py-16 sm:py-24">
        <div className={`${WRAP} grid gap-9 lg:grid-cols-[4fr_7fr] lg:gap-14`}>
          <div className="self-start lg:sticky lg:top-32">
            <RevealText as="h2" text="Tell us about your album" className={H2} />
            <p className="mt-3 max-w-[44ch] leading-relaxed text-(--muted)">Send the details you have now. We will confirm the price and the delivery date with you before we start.</p>
            <p className="mt-6 max-w-[44ch] font-medium text-(--accent)">Your first album is 20% off.</p>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <Reasons sheets={(pictures ?? ALBUM_PAGE_PICTURES).reasons} />

      <section id="faq" className="scroll-mt-6 py-16 sm:py-24">
        <div className={`${WRAP} grid gap-8 lg:grid-cols-[4fr_8fr]`}>
          <RevealText as="h2" text="Questions studios ask" className={H2} />
          <div className="divide-y divide-(--ink)/20 border-y border-(--ink)/20">
            {ALBUMS_FAQ.map(({ question, answer }) => (
              <details key={question} className="album-faq group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-medium [&::-webkit-details-marker]:hidden">
                  {question}
                  <FiPlus className="h-5 w-5 shrink-0 text-(--accent) transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-[62ch] pb-7 leading-relaxed text-(--muted)">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="album-dark bg-(--band) py-14 sm:py-20">
        <div className={`${WRAP} flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:justify-between`}>
          <RevealText as="h2" text="Send your first album today" className={H2} />
          <Magnetic className="shrink-0"><WhatsAppCta className="px-7 py-3.5" /></Magnetic>
        </div>
      </section>
    </AlbumsShell>
  )
}

export default AlbumsPage
