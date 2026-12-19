import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import StorePageShell from '../components/layout/StorePageShell'
import { FiImage, FiMessageCircle } from 'react-icons/fi'
import ProductCard from '../components/digital-store/ProductCard'
import PrintableCard from '../components/store/PrintableCard'
import StoreSectionHeading from '../components/store/StoreSectionHeading'
import { fetchDigitalStoreCategories, fetchDigitalStoreProducts } from '../utils/digitalStoreApi'
import { STORE_COLLECTIONS, ALBUM_PSD_ENQUIRY_MESSAGE } from '../data/storeProducts'
import { getWhatsAppHref } from '../utils/whatsapp'
import { useSEO } from '../hooks/useSEO'
import { seoFor } from '../seo/routes'

const ALL_CATEGORIES_FILTER = 'all'
const EASE = [0.22, 1, 0.36, 1]
const STEPS = ['Pick a printable', 'Pay in ₹ or $', 'Download instantly', 'Print or use on screen']
const INDIA_TIME_ZONES = ['Asia/Kolkata', 'Asia/Calcutta']

/* Visitors whose browser is set to Indian time see the rupee (Topmate)
   button first; everyone else sees the dollar (Etsy) button first. Runs
   after mount so the prerendered HTML and the first render agree. */
function usePreferInr() {
  const [preferInr, setPreferInr] = useState(true)
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
      setPreferInr(INDIA_TIME_ZONES.includes(tz))
    } catch {
      setPreferInr(true)
    }
  }, [])
  return preferInr
}

/* The store's promise as a strip of numbered steps that rise in one by one,
   joined by a rule that draws across behind them. */
function StepsStrip() {
  return (
    <ol className="relative mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
      <motion.span
        aria-hidden="true"
        className="absolute left-4 right-4 top-4 hidden h-px origin-left bg-[var(--store-accent)]/30 sm:block"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
      />
      {STEPS.map((step, i) => (
        <motion.li
          key={step}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 + i * 0.12, ease: EASE }}
          className="relative flex items-center gap-2.5 sm:flex-col sm:items-start"
        >
          <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--store-accent)]/40 bg-[#f8f7fb] font-mono-label text-xs text-[var(--store-accent-text)]">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className="text-sm font-medium text-[#17151f]">{step}</span>
        </motion.li>
      ))}
    </ol>
  )
}

function FilterPill({ label, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={`relative overflow-hidden px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
        isActive ? 'text-white border-transparent' : 'bg-white text-[#4b4a55] border-black/10 hover:border-[var(--store-accent)]'
      }`}
    >
      {isActive ? (
        <motion.span
          layoutId="catalog-filter-pill"
          className="absolute inset-0 bg-[var(--store-accent)] rounded-full"
          transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
        />
      ) : null}
      <span className="relative z-10">{label}</span>
    </button>
  )
}

function CatalogSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="card-store overflow-hidden">
          <div className="w-full h-48 shimmer" />
          <div className="p-5 space-y-3">
            <div className="h-4 shimmer rounded w-2/3" />
            <div className="h-3 shimmer rounded w-1/2" />
            <div className="h-6 shimmer rounded w-1/3 mt-4" />
          </div>
        </div>
      ))}
    </div>
  )
}

/* Album PSDs aren't for sale yet, so this is an enquiry, not a product:
   it collects interest on WhatsApp without listing something that
   doesn't exist. */
function AlbumTemplatesComingSoon() {
  return (
    <section id="album-templates" className="mt-20 scroll-mt-24">
      <div className="card-store flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--store-accent-soft)] text-[var(--store-accent-text)]">
          <FiImage className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--store-accent-text)]">Coming soon</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#17151f]">Wedding album PSD templates</h2>
          <p className="mt-2 text-[#4b4a55] leading-relaxed">
            Editable Photoshop album spreads for photographers and editors, from the team that designs
            McreatiK Studios&apos; wedding albums. Message us and we&apos;ll tell you the day they launch.
          </p>
        </div>
        <a
          href={getWhatsAppHref(ALBUM_PSD_ENQUIRY_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#17151f] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2a2735]"
        >
          <FiMessageCircle className="h-4 w-4" aria-hidden="true" />
          Tell me when they launch
        </a>
      </div>
    </section>
  )
}

function PrintableCollections({ preferInr }) {
  return STORE_COLLECTIONS.map((collection) => (
    <section key={collection.key} id={collection.key} className="mt-16 scroll-mt-24">
      <StoreSectionHeading eyebrow={collection.eyebrow} title={collection.title} subtitle={collection.subtitle} align="left" />
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {collection.products.map((product, index) => (
          <PrintableCard key={product.id} product={product} preferInr={preferInr} index={index} />
        ))}
      </div>
    </section>
  ))
}

export default function StoreCatalogPage() {
  const [categories, setCategories] = useState(null)
  const [products, setProducts] = useState(null)
  const [error, setError] = useState(null)
  const [selectedCategoryId, setSelectedCategoryId] = useState(ALL_CATEGORIES_FILTER)
  const preferInr = usePreferInr()

  useSEO(seoFor('/store'))

  useEffect(() => {
    let cancelled = false
    Promise.all([fetchDigitalStoreCategories(), fetchDigitalStoreProducts()])
      .then(([categoriesResult, productsResult]) => {
        if (!cancelled) {
          setCategories(categoriesResult)
          setProducts(productsResult)
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err)
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Every product carries only categoryId (ProductResponse) - requiresCustomization
  // lives on Category, so this lookup is what lets ProductCard show the right CTA
  // copy without each card fetching its own category.
  const categoryById = new Map((categories ?? []).map((c) => [c.id, c]))
  // A product with no published category (e.g. a test item left active in the
  // admin) has no place on the shelf, so it's left out rather than shown loose.
  const shelvedProducts = (products ?? []).filter((product) => categoryById.has(product.categoryId))
  const visibleProducts = shelvedProducts.filter(
    (product) => selectedCategoryId === ALL_CATEGORIES_FILTER || product.categoryId === selectedCategoryId
  )
  const isLoading = !products && !categories && !error
  // The customizable-templates section only appears once there's something in
  // it (or something to say about it), so an empty backend catalog never shows
  // an empty shelf under the printables.
  const showTemplatesSection = isLoading || Boolean(error) || shelvedProducts.length > 0

  return (
    <StorePageShell>
      <div className="relative isolate max-w-6xl mx-auto px-4 pt-28 pb-20">
        {/* Ambient accent glow — the store's one decorative touch */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-10 right-0 -z-10 h-72 w-72 rounded-full bg-[var(--store-accent)]/20 blur-[100px]" />
        <div aria-hidden="true" className="pointer-events-none absolute top-40 -left-20 -z-10 h-56 w-56 rounded-full bg-[#F0B37E]/15 blur-[90px]" />
        <StoreSectionHeading
          eyebrow="McreatiK Digital Store"
          title="Printables you can download and use today"
          subtitle="Party games, planners and kids activities. Pay in rupees from India or in dollars on Etsy, then download straight away."
          align="left"
        />
        <StepsStrip />

        <PrintableCollections preferInr={preferInr} />

        <AlbumTemplatesComingSoon />

        {showTemplatesSection ? (
          <section id="photographers" className="mt-20 scroll-mt-24">
            <StoreSectionHeading
              eyebrow="For photographers"
              title="Templates you customise and download here"
              subtitle="Fill in your details, preview instantly, and pay securely on McreatiK."
              align="left"
            />

            {error ? <p className="mt-8 text-red-600">Something went wrong loading the catalog. Please try again shortly.</p> : null}

            {isLoading ? <div className="mt-10"><CatalogSkeleton /></div> : null}

            {categories?.length > 1 ? (
              <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2 mt-10 mb-8">
                <FilterPill
                  id={ALL_CATEGORIES_FILTER}
                  label="All"
                  isActive={selectedCategoryId === ALL_CATEGORIES_FILTER}
                  onSelect={() => setSelectedCategoryId(ALL_CATEGORIES_FILTER)}
                />
                {categories.map((category) => (
                  <FilterPill
                    key={category.id}
                    id={category.id}
                    label={category.name}
                    isActive={selectedCategoryId === category.id}
                    onSelect={() => setSelectedCategoryId(category.id)}
                  />
                ))}
              </div>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {visibleProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  requiresCustomization={categoryById.get(product.categoryId)?.requiresCustomization ?? false}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </StorePageShell>
  )
}
