/* ============================================
   StoreCatalogPage — /store
   1. Hero: what the store sells, with a way straight
      into each occasion.
   2. Shop: a sticky bar to filter by occasion and
      pick ₹ (Topmate) or $ (Etsy), then each
      collection's bundle and its single printables.
   3. Album PSD templates: coming soon, as an enquiry.
   1b. The five kinds of product the store is built
      around, and which can be bought today.
   4. For photographers: the customizable products
      sold through McreatiK's own checkout (backend
      catalog), shown only when there are some.
   5. Questions people ask before buying.
   ============================================ */

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import StorePageShell from '../components/layout/StorePageShell'
import ProductCard from '../components/digital-store/ProductCard'
import StoreHero from '../components/store/StoreHero'
import StoreRange from '../components/store/StoreRange'
import PrintableCard, { BundleCard } from '../components/store/PrintableCard'
import AlbumPsdBand from '../components/store/AlbumPsdBand'
import StoreFaq from '../components/store/StoreFaq'
import { fetchDigitalStoreCategories, fetchDigitalStoreProducts } from '../utils/digitalStoreApi'
import { STORE_COLLECTIONS, CURRENCIES } from '../data/storeProducts'
import { useStoreCurrency } from '../hooks/useStoreCurrency'
import { useSEO } from '../hooks/useSEO'
import { seoFor } from '../seo/routes'

const ALL = 'all'
const ALL_CATEGORIES_FILTER = 'all'
const PRINTABLE_COUNT = STORE_COLLECTIONS.reduce((n, c) => n + c.products.length, 0)

function OccasionFilter({ value, onChange }) {
  const options = [{ key: ALL, label: 'All printables', count: PRINTABLE_COUNT }].concat(
    STORE_COLLECTIONS.map((c) => ({ key: c.key, label: c.label, count: c.products.length }))
  )
  return (
    <div role="group" aria-label="Show printables for" className="-mx-1 flex gap-1 overflow-x-auto px-1 py-1">
      {options.map((option) => {
        const active = value === option.key
        return (
          <button
            key={option.key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.key)}
            className={`store-focus whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              active ? 'bg-[#1A1C33] text-white' : 'text-[#3E4057] hover:bg-[#1A1C33]/[0.06]'
            }`}
          >
            {option.label}
            <span className={`ml-1.5 ${active ? 'text-white/60' : 'text-[#55576B]/70'}`}>{option.count}</span>
          </button>
        )
      })}
    </div>
  )
}

function CurrencySwitch({ value, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <span id="currency-label" className="hidden text-sm text-[#55576B] sm:inline">
        Prices in
      </span>
      <div role="radiogroup" aria-labelledby="currency-label" className="flex rounded-full bg-[#1A1C33]/[0.06] p-1">
        {Object.values(CURRENCIES).map((c) => {
          const active = value === c.code
          return (
            <button
              key={c.code}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`${c.label}, checkout on ${c.checkout}`}
              onClick={() => onChange(c.code)}
              className={`store-focus rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                active ? 'bg-white text-[#1A1C33] shadow-[0_1px_2px_rgba(26,28,51,0.15)]' : 'text-[#55576B] hover:text-[#1A1C33]'
              }`}
            >
              {c.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Collection({ collection, currency }) {
  const bundle = collection.products.find((p) => p.includes)
  const singles = collection.products.filter((p) => !p.includes)

  return (
    <section id={collection.key} aria-labelledby={`${collection.key}-title`} className="scroll-mt-36">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-[#1A1C33]/10 pb-4">
        <div>
          <h2 id={`${collection.key}-title`} className="font-display text-2xl font-bold tracking-tight text-[#1A1C33] sm:text-3xl">
            {collection.label}
          </h2>
          <p className="mt-1.5 text-[#55576B]">{collection.subtitle}</p>
        </div>
        <p className="text-sm text-[#55576B]">{collection.products.length} printables</p>
      </div>
      {bundle ? (
        <div className="mt-8">
          <BundleCard collection={collection} product={bundle} currency={currency} />
        </div>
      ) : null}
      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {singles.map((product) => (
          <PrintableCard key={product.id} product={product} currency={currency} />
        ))}
      </div>
    </section>
  )
}

function FilterPill({ label, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={`store-focus relative overflow-hidden px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
        isActive ? 'text-white border-transparent' : 'bg-white text-[#4b4a55] border-black/10 hover:border-[var(--store-accent)]'
      }`}
    >
      {isActive ? (
        <motion.span
          layoutId="catalog-filter-pill"
          className="absolute inset-0 bg-[#1A1C33] rounded-full"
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

export default function StoreCatalogPage() {
  const [categories, setCategories] = useState(null)
  const [products, setProducts] = useState(null)
  const [error, setError] = useState(null)
  const [selectedCategoryId, setSelectedCategoryId] = useState(ALL_CATEGORIES_FILTER)
  const [occasion, setOccasion] = useState(ALL)
  const [currency, setCurrency] = useStoreCurrency()
  const shopRef = useRef(null)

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

  function shopOccasion(key) {
    setOccasion(key)
    shopRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
  }

  const visibleCollections = STORE_COLLECTIONS.filter((c) => occasion === ALL || c.key === occasion)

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
  // Only shown once there's something in it (or something to say about it), so
  // an empty backend catalog never leaves an empty shelf on the page.
  const showTemplatesSection = isLoading || Boolean(error) || shelvedProducts.length > 0

  return (
    <StorePageShell>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <StoreHero onShop={shopOccasion} />
        <StoreRange onShop={shopOccasion} hasAgreements={shelvedProducts.length > 0} />
      </div>

      <div ref={shopRef} id="shop" className="scroll-mt-16">
        <div className="sticky top-16 z-30 border-y border-[#1A1C33]/10 bg-[#f8f7fb]/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
            <OccasionFilter value={occasion} onChange={setOccasion} />
            <CurrencySwitch value={currency} onChange={setCurrency} />
          </div>
        </div>

        <div className="mx-auto max-w-6xl space-y-20 px-4 pt-12 sm:px-6">
          {visibleCollections.map((collection) => (
            <Collection key={collection.key} collection={collection} currency={currency} />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-24 px-4 pb-24 pt-24 sm:px-6">
        <AlbumPsdBand />

        {showTemplatesSection ? (
          <section id="photographers" aria-labelledby="photographers-title" className="scroll-mt-32">
            <div className="border-b border-[#1A1C33]/10 pb-4">
              <h2 id="photographers-title" className="font-display text-2xl font-bold tracking-tight text-[#1A1C33] sm:text-3xl">
                For photographers and small businesses
              </h2>
              <p className="mt-1.5 max-w-[62ch] text-[#55576B]">
                Agreement templates and guides you fill in, preview and pay for here on McreatiK, in rupees. Quotation
                templates are coming soon.
              </p>
            </div>

            {error ? (
              <p className="mt-8 text-red-700">
                Something went wrong loading the catalog. Refresh the page, or email connect@mcreatik.com if it keeps happening.
              </p>
            ) : null}

            {isLoading ? <div className="mt-10"><CatalogSkeleton /></div> : null}

            {categories?.length > 1 ? (
              <div role="group" aria-label="Filter by category" className="mt-8 flex flex-wrap gap-2">
                <FilterPill
                  label="All"
                  isActive={selectedCategoryId === ALL_CATEGORIES_FILTER}
                  onSelect={() => setSelectedCategoryId(ALL_CATEGORIES_FILTER)}
                />
                {categories.map((category) => (
                  <FilterPill
                    key={category.id}
                    label={category.name}
                    isActive={selectedCategoryId === category.id}
                    onSelect={() => setSelectedCategoryId(category.id)}
                  />
                ))}
              </div>
            ) : null}

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

        <StoreFaq />
      </div>
    </StorePageShell>
  )
}
