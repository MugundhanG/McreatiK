import fs from 'node:fs'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, within, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import TechNavbar from '../components/layout/Navbar'
import TechFooter from '../components/layout/Footer'
import StudiosNavbar from '../components/studios/Navbar'
import StudiosFooter from '../components/studios/Footer'
import StoreFooter from '../components/store/Footer'
import ImShell from '../components/instant-memories/ImShell'
import HomeFooter from '../components/home/Footer'
import HomeContact from '../components/home/Contact'
import { DEPARTMENTS } from './departments'

vi.mock('@emailjs/browser', () => ({ default: { send: vi.fn() } }))

const at = (path, ui) => render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>)
const hrefs = (el) => within(el).getAllByRole('link').map((l) => l.getAttribute('href'))
const others = (own) => DEPARTMENTS.map((d) => d.href).filter((href) => href !== own)

describe('every McreatiK site leads to the others', () => {
  it.each([
    ['/tech', <TechNavbar key="t" />],
    ['/studios', <StudiosNavbar key="s" />],
    ['/instant-memories', <ImShell key="i" />],
  ])('%s has an "Our other services" menu', (path, ui) => {
    at(path, ui)
    const button = screen.getByRole('button', { name: 'Our other services' })
    fireEvent.click(button)
    expect(hrefs(document.getElementById(button.getAttribute('aria-controls')))).toEqual(others(path))
  })

  it.each([
    ['/tech', <TechFooter key="t" />],
    ['/studios', <StudiosFooter key="s" />],
    ['/store', <StoreFooter key="d" />],
    ['/', <HomeFooter key="h" />],
  ])('the footer of %s links to them', (path, ui) => {
    at(path, ui)
    expect(hrefs(screen.getByRole('contentinfo'))).toEqual(expect.arrayContaining(others(path)))
  })

  it('sends the old Studios albums page to /albums', () => {
    const { redirects } = JSON.parse(fs.readFileSync('vercel.json', 'utf8'))
    expect(redirects).toContainEqual({ source: '/studios/albums', destination: '/albums', permanent: true })
  })
})

describe('the main page enquiry', () => {
  beforeEach(() => emailjs.send.mockReset().mockResolvedValue({ status: 200 }))

  it('shows the album fields for Albums and sends them to the Albums department', async () => {
    at('/', <HomeContact />)
    expect(screen.queryByLabelText(/Album size/)).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /^Albums/ }))
    expect(screen.queryByText('Website Development')).not.toBeInTheDocument()

    const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } })
    type(/Your name/, 'Asha')
    type(/WhatsApp number/, '+91 98765 43210')
    type(/Email/, 'asha@example.com')
    type(/^Event/, 'Reception')
    fireEvent.click(screen.getByRole('button', { name: 'Send enquiry' }))

    await waitFor(() => expect(emailjs.send).toHaveBeenCalledTimes(1))
    expect(emailjs.send.mock.calls[0][2]).toMatchObject({ department: 'McreatiK Albums', service: 'Album design: Reception' })
  })
})
