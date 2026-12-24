import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AlbumsPage from './AlbumsPage'
import StudiosPage from './StudiosPage'
import { existsSync } from 'node:fs'
import { ALBUM_CATEGORIES, ALBUM_CEREMONY, ALBUM_HERO_SHEETS, ALBUM_PRICES, ALBUM_SAMPLES } from '../data/albums'
import emailjs from '@emailjs/browser'
import { structuredDataFor } from '../seo/structuredData'
import { fetchAlbumPage, fetchAlbumSamples } from '../utils/cmsApi'

const WHATSAPP = "https://wa.me/919952758545?text=Hi%2C%20I'd%20like%20to%20know%20about%20McreatiK%20Albums"

// The flip library needs real layout; stand in for it as a two-page book.
vi.mock('react-pageflip', async () => {
  const { forwardRef, useImperativeHandle, useRef } = await import('react')
  return {
    default: forwardRef(function FlipBook({ onFlip, startPage = 0 }, ref) {
      const atRef = useRef(startPage)
      const turn = (page) => { atRef.current = page; onFlip({ data: page }) }
      useImperativeHandle(ref, () => ({
        pageFlip: () => ({
          flipNext: () => turn(atRef.current + 2),
          flipPrev: () => turn(Math.max(0, atRef.current - 2)),
        }),
      }))
      return null
    }),
  }
})

vi.mock('../utils/cmsApi', async (original) => ({ ...(await original()), fetchAlbumPage: vi.fn(), fetchAlbumSamples: vi.fn() }))
vi.mock('@emailjs/browser', () => ({ default: { send: vi.fn() } }))
beforeEach(() => {
  fetchAlbumSamples.mockRejectedValue(new Error('offline'))
  fetchAlbumPage.mockRejectedValue(new Error('offline'))
  emailjs.send.mockReset()
})

// jsdom has no modal dialogs
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true }
  HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new Event('close')) }
})

const renderPage = () => render(<MemoryRouter initialEntries={['/albums']}><AlbumsPage /></MemoryRouter>)

describe('AlbumsPage', () => {
  it('sends every call to action to the albums WhatsApp chat', () => {
    renderPage()
    const links = screen.getAllByRole('link', { name: /chat on whatsapp/i })
    expect(links).toHaveLength(3)
    links.forEach((l) => expect(l).toHaveAttribute('href', WHATSAPP))
  })

  const openButtons = () => screen.queryAllByRole('button', { name: /^open album/i })

  it('shows one card per event, and opening it steps through that album only', () => {
    renderPage()
    expect(openButtons()).toHaveLength(ALBUM_SAMPLES.length)

    fireEvent.click(screen.getByRole('button', { name: 'Birthday' }))
    expect(openButtons()).toHaveLength(1)
    const birthday = ALBUM_SAMPLES.find((a) => a.category === 'Birthday')
    expect(screen.getByText('Birthday album, 13 sheets')).toBeInTheDocument()

    fireEvent.click(openButtons()[0])
    const dialog = screen.getByRole('dialog', { name: birthday.title })
    const [previous, next] = ['Previous sheet', 'Next sheet'].map((name) => within(dialog).getByRole('button', { name }))
    expect(within(dialog).getByText('Sheet 1 of 13')).toBeInTheDocument()
    expect(previous).toBeDisabled()
    for (let i = 1; i < 13; i++) fireEvent.click(next)
    expect(within(dialog).getByText('Sheet 13 of 13')).toBeInTheDocument()
    expect(next).toBeDisabled()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('shows the albums from the admin, in their order, and only those', async () => {
    fetchAlbumSamples.mockResolvedValue([
      { title: 'Raj Reception', category: 'RECEPTION', sheets: [{ url: 'https://media.example/a.webp', altText: null }] },
      { title: 'MK Reception', category: 'RECEPTION', sheets: [{ url: 'https://mcreatik.com/albums/wedding-2.webp', altText: 'Window light' }] },
      { title: 'Asha', category: 'BABY_SHOWER', sheets: [{ url: 'https://media.example/b.webp', altText: null }] },
    ])
    renderPage()
    await screen.findByText('Raj Reception')
    expect(openButtons().map((b) => b.querySelector('img').getAttribute('src'))).toEqual(
      ['https://media.example/a.webp', '/albums/wedding-2.webp', 'https://media.example/b.webp']
    )
    fireEvent.click(screen.getByRole('button', { name: 'Reception' }))
    expect(openButtons().map((b) => b.getAttribute('aria-label'))).toEqual(['Open album: Raj Reception', 'Open album: MK Reception'])
    expect(screen.getAllByText('Reception album, 1 sheet')).toHaveLength(2)
  })

  it('offers every category, and says so when one has no sheets yet', () => {
    renderPage()
    const filters = within(screen.getByRole('group', { name: 'Filter by event' }))
    expect(filters.getAllByRole('button').map((b) => b.textContent)).toEqual(
      ['All', 'Wedding', 'Reception', 'Couples', 'Birthday', 'Baby shower', 'Pre/Post wedding']
    )
    filters.getAllByRole('button').forEach((button) => {
      fireEvent.click(button)
      const albums = openButtons().length
      expect(Boolean(screen.queryByText(/samples are coming soon/i))).toBe(albums === 0)
    })
    expect(ALBUM_SAMPLES.every((s) => ALBUM_CATEGORIES.includes(s.category))).toBe(true)
  })

  it('turns the hero album from the first to the last sheet, and stops at both ends', async () => {
    renderPage()
    const count = ALBUM_HERO_SHEETS.length
    await screen.findByText(`Sheet 1 of ${count}`)
    const [previous, next] = ['Previous page', 'Next page'].map((name) => screen.getByRole('button', { name }))
    expect(screen.getByText(`Sheet 1 of ${count}`)).toBeInTheDocument()
    expect(previous).toBeDisabled()
    for (let sheet = 2; sheet <= count; sheet++) {
      fireEvent.click(next)
      expect(screen.getByText(`Sheet ${sheet} of ${count}`)).toBeInTheDocument()
    }
    expect(next).toBeDisabled()
    fireEvent.click(previous)
    expect(screen.getByText(`Sheet ${count - 1} of ${count}`)).toBeInTheDocument()
  })

  it('shows the hero and "why choose us" sheets chosen in the admin', async () => {
    fetchAlbumPage.mockResolvedValue({
      hero: [{ url: 'https://media.example/new.webp', altText: null }, { url: 'https://mcreatik.com/albums/hero-2.webp', altText: 'x' }],
      reasons: [{ url: 'https://media.example/one.webp', altText: null }],
    })
    renderPage()
    expect(screen.queryByText(/^Sheet 1 of/)).not.toBeInTheDocument() // waits rather than showing the old ones first
    expect(await screen.findByText('Sheet 1 of 2')).toBeInTheDocument()
    const srcs = () => [...document.querySelectorAll('img')].map((i) => i.getAttribute('src'))
    expect(srcs()).toContain('https://media.example/one.webp')
    ALBUM_CEREMONY.forEach((src) => expect(srcs()).not.toContain(src))
  })

  it('checks the enquiry, then emails every detail that was filled in', async () => {
    emailjs.send.mockResolvedValue({ status: 200 })
    renderPage()
    const form = within(screen.getByRole('form', { name: 'Album enquiry' }))
    const fill = (label, value) => fireEvent.change(form.getByLabelText(label), { target: { value } })
    const submit = () => fireEvent.click(form.getByRole('button', { name: 'Send enquiry' }))
    fill(/number of sheets/i, '0')
    submit()
    expect(form.getByText('Please choose the event')).toBeInTheDocument()
    expect(form.getByText('Enter a number from 1 to 300')).toBeInTheDocument()
    await waitFor(() => expect(form.getByLabelText('Your name')).toHaveFocus())
    expect(emailjs.send).not.toHaveBeenCalled()

    fill('Your name', 'Raj')
    fill(/studio name/i, 'Raj Studio')
    fill('WhatsApp number', '+91 90000 00000')
    fill('Email', 'raj@example.test')
    fill('Event', 'Reception')
    fill(/album size/i, '12 × 36 inches')
    fill(/number of sheets/i, '30')
    fill(/needed by/i, '2030-01-15')
    submit()
    expect(await form.findByText(/enquiry sent/i)).toBeInTheDocument()
    expect(emailjs.send.mock.calls[0][2]).toEqual({
      from_name: 'Raj', from_email: 'raj@example.test', phone: '+91 90000 00000', service: 'Album design: Reception', department: 'McreatiK Albums',
      message: 'Studio: Raj Studio\nEvent: Reception\nAlbum size: 12 × 36 inches\nNumber of sheets: 30\nNeeded by: 15-01-2030',
    })
    expect(form.getByLabelText('Your name')).toHaveValue('')
  })

  it('keeps the enquiry and offers WhatsApp when it cannot be sent', async () => {
    emailjs.send.mockRejectedValue(new Error('offline'))
    renderPage()
    const form = within(screen.getByRole('form', { name: 'Album enquiry' }))
    Object.entries({ 'Your name': 'Raj', 'WhatsApp number': '9000000000', Email: 'raj@example.test', Event: 'Wedding' })
      .forEach(([label, value]) => fireEvent.change(form.getByLabelText(label), { target: { value } }))
    fireEvent.click(form.getByRole('button', { name: 'Send enquiry' }))
    expect(await form.findByText(/was not sent/i)).toBeInTheDocument()
    expect(form.getByRole('link', { name: /chat on whatsapp/i })).toHaveAttribute('href', WHATSAPP)
    expect(form.getByLabelText('Your name')).toHaveValue('Raj')
  })

  it('works out the album price, never below the minimum', () => {
    renderPage()
    const slip = within(document.querySelector('.album-slip'))
    const total = () => slip.getByText('Album design').nextSibling.textContent
    const set = (label, value) => fireEvent.change(slip.getByRole('slider', { name: label }), { target: { value } })
    set(/creative/i, '0')
    expect(total()).toBe('₹1,800')
    set(/creative/i, '10') // 30 × 60 + 10 × 40
    expect(total()).toBe('₹2,200')
    set(/total sheets/i, '10') // never more creative sheets than sheets
    expect(total()).toBe('₹1,500')
    expect(slip.getByText('Minimum album price')).toBeInTheDocument()
    set(/total sheets/i, '20')
    set(/creative/i, '20')
    expect(total()).toBe('₹2,000')
  })

  it('keeps the other McreatiK sites inside one "Our other services" menu', () => {
    renderPage()
    const header = within(screen.getByRole('banner'))
    const hrefs = () => header.getAllByRole('link').map((l) => l.getAttribute('href'))
    expect(hrefs()).not.toContain('/tech')
    fireEvent.click(header.getByRole('button', { name: 'Our other services' }))
    expect(hrefs()).toEqual(expect.arrayContaining(['/tech', '/studios', '/store', '/instant-memories']))
  })

  it('links to the other McreatiK sites, and every sheet it shows exists', () => {
    renderPage()
    const footer = within(screen.getByRole('contentinfo'))
    ;['/studios', '/tech', '/instant-memories', '/store'].forEach((href) => {
      expect(footer.getAllByRole('link').some((l) => l.getAttribute('href') === href)).toBe(true)
    })
    const files = [...[...ALBUM_SAMPLES.flatMap((a) => a.sheets), ...ALBUM_HERO_SHEETS, ...ALBUM_PRICES].map((s) => s.src), ...ALBUM_CEREMONY, ...ALBUM_HERO_SHEETS.flatMap((s) => [s.small, s.mirror])]
    files.forEach((src) => expect(existsSync(`public${src}`), src).toBe(true))
  })

  it('is where /studios#albums now leads', async () => {
    render(
      <MemoryRouter initialEntries={['/studios#albums']}>
        <Routes>
          <Route path="/studios" element={<StudiosPage />} />
          <Route path="/albums" element={<p>albums page</p>} />
        </Routes>
      </MemoryRouter>
    )
    expect(await screen.findByText('albums page')).toBeInTheDocument()
  })

  it('publishes its own LocalBusiness and FAQ markup', () => {
    const graph = structuredDataFor('/albums')['@graph']
    expect(graph.find((n) => n['@type'] === 'LocalBusiness').name).toBe('McreatiK Albums')
    expect(graph.find((n) => n['@type'] === 'FAQPage').mainEntity[0].name).toMatch(/album sizes/i)
  })
})
