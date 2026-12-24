/* ============================================
   StudiosPage — McreatiK Studios
   The main scroll: Home, About, Offerings,
   Pricing, and Book. Gallery, Experience, and
   Blog are now their own standalone pages (see
   StudiosGalleryPage, StudiosExperiencePage,
   StudiosBlogPage).
   ============================================ */

import React, { lazy, useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import StudiosHero from '../components/studios/Hero'
import StudiosPageShell from '../components/layout/StudiosPageShell'
import { setFavicon } from '../utils/setFavicon'
import { useScrollToHash } from '../hooks/useScrollToHash'
import { useSEO } from '../hooks/useSEO'
import { seoFor } from '../seo/routes'

const StudiosGalleryPreview = lazy(() => import('../components/studios/GalleryPreview'))
const StudiosOfferings = lazy(() => import('../components/studios/Offerings'))
const StudiosPricing = lazy(() => import('../components/studios/Pricing'))
const InstantMemoriesTeaser = lazy(() => import('../components/studios/instant-memories/Teaser'))
const StudiosAbout = lazy(() => import('../components/studios/About'))
const StudiosFaq = lazy(() => import('../components/studios/Faq'))
const StudiosContact = lazy(() => import('../components/studios/Contact'))

function StudiosPage() {
  const { hash } = useLocation()
  useSEO(seoFor('/studios'))

  useEffect(() => {
    setFavicon('/favicon-studios.png')
  }, [])

  useScrollToHash()

  // Album design moved to its own page. A hash never reaches the server, so
  // this can't be a vercel.json redirect.
  if (hash === '#albums') return <Navigate to="/albums" replace />

  return (
    <StudiosPageShell>
      <StudiosHero />
      <StudiosGalleryPreview />
      <StudiosOfferings />
      <InstantMemoriesTeaser />
      <StudiosPricing />
      <StudiosAbout />
      <StudiosFaq />
      <StudiosContact />
    </StudiosPageShell>
  )
}

export default StudiosPage
