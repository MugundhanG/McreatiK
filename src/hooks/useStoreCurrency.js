import { useCallback, useEffect, useState } from 'react'

/* ============================================
   useStoreCurrency
   Which currency the storefront shows prices and
   buy buttons in: INR (Topmate) or USD (Etsy).
   A visitor's own pick is remembered; until they
   pick, browsers set to Indian time get INR and
   everyone else gets USD. Starts as INR on the
   first render and settles after mount, so the
   prerendered HTML and the first client render
   always match.
   ============================================ */

const STORAGE_KEY = 'mcreatik-store-currency'
const INDIA_TIME_ZONES = ['Asia/Kolkata', 'Asia/Calcutta']

function guessCurrency() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'INR' || saved === 'USD') return saved
  } catch {
    /* storage blocked: fall through to the time-zone guess */
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    return INDIA_TIME_ZONES.includes(tz) ? 'INR' : 'USD'
  } catch {
    return 'INR'
  }
}

export function useStoreCurrency() {
  const [currency, setCurrencyState] = useState('INR')

  useEffect(() => {
    setCurrencyState(guessCurrency())
  }, [])

  const setCurrency = useCallback((next) => {
    setCurrencyState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage blocked: the choice still holds for this visit */
    }
  }, [])

  return [currency, setCurrency]
}
