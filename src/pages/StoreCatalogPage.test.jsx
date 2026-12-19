import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import StoreCatalogPage from './StoreCatalogPage'
import { AuthProvider } from '../context/AuthContext'
import { CartProvider } from '../context/CartContext'
import * as api from '../utils/digitalStoreApi'

const CATEGORY_AGREEMENTS = {
  id: 1,
  name: 'Agreements',
  slug: 'agreements',
  description: null,
  requiresCustomization: true,
  sortOrder: 0,
  status: 'PUBLISHED',
}

const CATEGORY_TEMPLATES = {
  id: 2,
  name: 'Templates',
  slug: 'templates',
  description: null,
  requiresCustomization: false,
  sortOrder: 1,
  status: 'PUBLISHED',
}

const PRODUCT_AGREEMENT = {
  id: 'p1',
  name: 'Wedding Photography Agreement',
  categoryId: 1,
  productType: 'AGREEMENT_DOCUMENT',
  price: 99.0,
  currency: 'INR',
  fieldSchema: { fields: [] },
  marketingContent: null,
}

const PRODUCT_TEMPLATE = {
  id: 'p2',
  name: 'Social Media Template Pack',
  categoryId: 2,
  productType: 'STATIC_ASSET',
  price: 49.0,
  currency: 'INR',
  fieldSchema: null,
  marketingContent: null,
}

function renderPage() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <CartProvider>
          <StoreCatalogPage />
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  )
}

beforeEach(() => {
  vi.restoreAllMocks()
  // StorePageShell renders StoreNavbar, which reads useAuth() and useCart() -
  // AuthProvider's mount-time refresh() call needs a fetch mock (this page's
  // own auth state isn't under test here, only that the shell renders without
  // crashing). Signed-out means CartProvider never calls the cart endpoint, so
  // the same 401 stub covers both.
  globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, status: 401, json: async () => ({ message: 'no session' }) })
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('StoreCatalogPage', () => {
  it('renders every product with the CTA copy matching its own category', async () => {
    vi.spyOn(api, 'fetchDigitalStoreCategories').mockResolvedValue([CATEGORY_AGREEMENTS, CATEGORY_TEMPLATES])
    vi.spyOn(api, 'fetchDigitalStoreProducts').mockResolvedValue([PRODUCT_AGREEMENT, PRODUCT_TEMPLATE])
    renderPage()

    expect(await screen.findByText('Wedding Photography Agreement')).toBeInTheDocument()
    expect(screen.getByText('Social Media Template Pack')).toBeInTheDocument()

    const ctas = screen.getAllByTestId('product-card-cta')
    expect(ctas.some((el) => el.textContent.includes('Customize & Buy'))).toBe(true)
    expect(ctas.some((el) => el.textContent.includes('Add to Cart'))).toBe(true)
  })

  it('filters the product grid by the selected category', async () => {
    vi.spyOn(api, 'fetchDigitalStoreCategories').mockResolvedValue([CATEGORY_AGREEMENTS, CATEGORY_TEMPLATES])
    vi.spyOn(api, 'fetchDigitalStoreProducts').mockResolvedValue([PRODUCT_AGREEMENT, PRODUCT_TEMPLATE])
    renderPage()

    await screen.findByText('Wedding Photography Agreement')

    fireEvent.click(screen.getByRole('button', { name: 'Templates' }))

    expect(screen.queryByText('Wedding Photography Agreement')).not.toBeInTheDocument()
    expect(screen.getByText('Social Media Template Pack')).toBeInTheDocument()
  })

  it('shows every product again after switching back to "All"', async () => {
    vi.spyOn(api, 'fetchDigitalStoreCategories').mockResolvedValue([CATEGORY_AGREEMENTS, CATEGORY_TEMPLATES])
    vi.spyOn(api, 'fetchDigitalStoreProducts').mockResolvedValue([PRODUCT_AGREEMENT, PRODUCT_TEMPLATE])
    renderPage()

    await screen.findByText('Wedding Photography Agreement')
    fireEvent.click(screen.getByRole('button', { name: 'Templates' }))
    fireEvent.click(screen.getByRole('button', { name: 'All' }))

    await waitFor(() => expect(screen.getByText('Wedding Photography Agreement')).toBeInTheDocument())
    expect(screen.getByText('Social Media Template Pack')).toBeInTheDocument()
  })

  it('always shows the printables, and hides the templates section when the backend catalog is empty', async () => {
    vi.spyOn(api, 'fetchDigitalStoreCategories').mockResolvedValue([])
    vi.spyOn(api, 'fetchDigitalStoreProducts').mockResolvedValue([])
    renderPage()

    expect(screen.getByText('New Year 2027 Bundle')).toBeInTheDocument()
    expect(screen.getByText('Christmas Party Games Bundle')).toBeInTheDocument()
    await waitFor(() => expect(screen.queryByRole('heading', { name: 'For photographers and small businesses' })).not.toBeInTheDocument())
  })

  it('gives every printable a rupee (Topmate) and a dollar (Etsy) buy link', () => {
    vi.spyOn(api, 'fetchDigitalStoreCategories').mockResolvedValue([])
    vi.spyOn(api, 'fetchDigitalStoreProducts').mockResolvedValue([])
    renderPage()

    const inrLinks = screen.getAllByTestId('buy-inr')
    const usdLinks = screen.getAllByTestId('buy-usd')
    expect(inrLinks).toHaveLength(8)
    expect(usdLinks).toHaveLength(8)
    inrLinks.forEach((a) => expect(a.getAttribute('href')).toMatch(/^https:\/\/topmate\.io\/mcreatik_digital_store\/\d+$/))
    usdLinks.forEach((a) => expect(a.getAttribute('href')).toMatch(/^https:\/\/www\.etsy\.com\/listing\/\d+\//))
  })

  it('offers the album PSD templates as an enquiry, not a product', () => {
    vi.spyOn(api, 'fetchDigitalStoreCategories').mockResolvedValue([])
    vi.spyOn(api, 'fetchDigitalStoreProducts').mockResolvedValue([])
    renderPage()

    expect(screen.getByText('Wedding album PSD templates')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /get notified on whatsapp/i }).getAttribute('href')).toMatch(/^https:\/\/wa\.me\//)
  })

  it('switches every price and buy button between rupees and dollars', () => {
    vi.spyOn(api, 'fetchDigitalStoreCategories').mockResolvedValue([])
    vi.spyOn(api, 'fetchDigitalStoreProducts').mockResolvedValue([])
    renderPage()

    fireEvent.click(screen.getByRole('radio', { name: /INR/ }))
    expect(screen.getByRole('link', { name: 'Buy 2027 Planner for ₹349 on Topmate' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('radio', { name: /USD/ }))
    expect(screen.getByRole('link', { name: 'Buy 2027 Planner for $6.99 on Etsy' })).toBeInTheDocument()
  })

  it('works out a bundle saving from the prices of what it includes', () => {
    vi.spyOn(api, 'fetchDigitalStoreCategories').mockResolvedValue([])
    vi.spyOn(api, 'fetchDigitalStoreProducts').mockResolvedValue([])
    renderPage()

    fireEvent.click(screen.getByRole('radio', { name: /INR/ }))
    // 299 + 349 + 299 = 947, bundle 599
    expect(screen.getByText('You save ₹348.')).toBeInTheDocument()
  })

  it('narrows the printables to one occasion', () => {
    vi.spyOn(api, 'fetchDigitalStoreCategories').mockResolvedValue([])
    vi.spyOn(api, 'fetchDigitalStoreProducts').mockResolvedValue([])
    renderPage()

    fireEvent.click(screen.getByRole('button', { name: /^Christmas/ }))
    expect(screen.queryByText('New Year 2027 Bundle')).not.toBeInTheDocument()
    expect(screen.getByText('Christmas Printables Mega Bundle')).toBeInTheDocument()
  })

  it('leaves out a backend product that has no published category', async () => {
    vi.spyOn(api, 'fetchDigitalStoreCategories').mockResolvedValue([CATEGORY_AGREEMENTS, CATEGORY_TEMPLATES])
    vi.spyOn(api, 'fetchDigitalStoreProducts').mockResolvedValue([
      PRODUCT_AGREEMENT,
      { ...PRODUCT_TEMPLATE, id: 'p3', name: 'Stray Test Product', categoryId: null },
    ])
    renderPage()

    expect(await screen.findByText('Wedding Photography Agreement')).toBeInTheDocument()
    expect(screen.queryByText('Stray Test Product')).not.toBeInTheDocument()
  })

  it('hides the templates section quietly when the catalog fails to load', async () => {
    vi.spyOn(api, 'fetchDigitalStoreCategories').mockRejectedValue(new Error('boom'))
    vi.spyOn(api, 'fetchDigitalStoreProducts').mockResolvedValue([])
    renderPage()

    expect(screen.getByText('New Year 2027 Bundle')).toBeInTheDocument()
    await waitFor(() => expect(api.fetchDigitalStoreCategories).toHaveBeenCalled())
    expect(screen.queryByText(/something went wrong/i)).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'For photographers and small businesses' })).not.toBeInTheDocument()
  })
})
