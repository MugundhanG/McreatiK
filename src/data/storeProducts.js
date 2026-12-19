/* ============================================
   storeProducts
   The printables McreatiK sells on Topmate (INR,
   for buyers in India) and Etsy (USD, for buyers
   everywhere else). The storefront lists them here
   and sends each buyer to the checkout for the
   currency they picked, so mcreatik.com never takes
   the payment itself.

   To add a product: add an entry to the right
   collection, put a square image in /public/store,
   and paste both listing links. Prices and page
   counts must match the live listings and files
   (read Dec 19, 2026). A bundle lists what it
   `includes` (ids from the same collection); its
   saving is worked out from those prices, never
   typed in.
   ============================================ */

export const CURRENCIES = {
  INR: { code: 'INR', label: '₹ INR', checkout: 'Topmate', otherLabel: 'Pay in rupees on Topmate instead' },
  USD: { code: 'USD', label: '$ USD', checkout: 'Etsy', otherLabel: 'Pay in US dollars on Etsy instead' },
}

export const STORE_COLLECTIONS = [
  {
    key: 'new-year',
    label: 'New Year 2027',
    subtitle: 'Plan the year you want with a 2027 planner and a resolution kit, then celebrate with games for the 31st.',
    products: [
      {
        id: 'ny-bundle',
        name: 'New Year 2027 Bundle',
        description: 'Everything for New Year in one download: the party games, the 2027 planner and the reset kit.',
        image: '/store/ny-bundle.webp',
        specs: ['78 pages', 'A4 and US Letter'],
        includes: ['ny-party-games', 'ny-planner', 'ny-reset-kit'],
        prices: {
          INR: { amount: 599, href: 'https://topmate.io/mcreatik_digital_store/2468142' },
          USD: { amount: 13.99, href: 'https://www.etsy.com/listing/4643972829/new-year-2027-bundle-nye-party-games' },
        },
      },
      {
        id: 'ny-party-games',
        name: "New Year's Eve Party Games 2027",
        shortName: '15 party games for the 31st',
        description: 'Trivia, bingo, charades and countdown cards for kids, teens and adults.',
        image: '/store/ny-party-games.webp',
        specs: ['15 games', '35 pages', 'A4 and US Letter'],
        prices: {
          INR: { amount: 299, href: 'https://topmate.io/mcreatik_digital_store/2468102' },
          USD: { amount: 5.99, href: 'https://www.etsy.com/listing/4643965508/new-years-eve-party-games-2027-printable' },
        },
      },
      {
        id: 'ny-planner',
        name: '2027 Planner',
        shortName: 'The 2027 planner',
        description: 'Monthly, weekly and daily pages with Sunday or Monday start, plus a version for tablets.',
        image: '/store/ny-planner.webp',
        specs: ['26 pages', 'Printable and digital', 'A4 and US Letter'],
        prices: {
          INR: { amount: 349, href: 'https://topmate.io/mcreatik_digital_store/2468117' },
          USD: { amount: 6.99, href: 'https://www.etsy.com/listing/4643966072/2027-planner-printable-monthly-weekly' },
        },
      },
      {
        id: 'ny-reset-kit',
        name: 'New Year Reset Kit 2027',
        shortName: 'The goal-setting kit',
        description: 'A year in review, vision board bingo and a goal plan to print or fill in on screen.',
        image: '/store/ny-reset-kit.webp',
        specs: ['17 pages', 'Fillable PDF', 'A4 and US Letter'],
        prices: {
          INR: { amount: 299, href: 'https://topmate.io/mcreatik_digital_store/2468128' },
          USD: { amount: 5.99, href: 'https://www.etsy.com/listing/4643972455/2027-goal-setting-printable-vision-board' },
        },
      },
    ],
  },
  {
    key: 'christmas',
    label: 'Christmas',
    subtitle: 'Everything for a festive party at home or at work: games, gift tags and activities for kids.',
    products: [
      {
        id: 'xmas-mega-bundle',
        name: 'Christmas Printables Mega Bundle',
        description: 'The party games, the kids activity pack and the gift tags together in one download.',
        image: '/store/xmas-mega-bundle.webp',
        specs: ['86 pages', 'A4 and US Letter'],
        includes: ['xmas-party-games', 'xmas-kids-pack', 'xmas-gift-tags'],
        prices: {
          INR: { amount: 499, href: 'https://topmate.io/mcreatik_digital_store/2467941' },
          USD: { amount: 14.99, href: 'https://www.etsy.com/listing/4643952747/christmas-printables-mega-bundle-party' },
        },
      },
      {
        id: 'xmas-party-games',
        name: 'Christmas Party Games Bundle',
        shortName: '8 Christmas party games',
        description: 'Trivia with answer key, bingo, charades and Would You Rather for family and office parties.',
        image: '/store/xmas-party-games.webp',
        specs: ['8 games', '55 pages', 'A4 and US Letter'],
        prices: {
          INR: { amount: 299, href: 'https://topmate.io/mcreatik_digital_store/2467913' },
          USD: { amount: 9.99, href: 'https://www.etsy.com/listing/4643944912/christmas-party-games-bundle-printable' },
        },
      },
      {
        id: 'xmas-kids-pack',
        name: 'Kids Christmas Activity Pack',
        shortName: 'The kids activity pack',
        description: 'Letter to Santa, an editable Nice List certificate, word searches, mazes and colouring.',
        image: '/store/xmas-kids-pack.webp',
        specs: ['25 pages', 'Ages 4 to 10', 'A4 and US Letter'],
        prices: {
          INR: { amount: 249, href: 'https://topmate.io/mcreatik_digital_store/2467932' },
          USD: { amount: 7.99, href: 'https://www.etsy.com/listing/4643945810/kids-christmas-activity-pack-letter-to' },
        },
      },
      {
        id: 'xmas-gift-tags',
        name: 'Christmas Gift Tags and Labels',
        shortName: 'Gift tags and labels',
        description: '12 To/From tag designs you can type on, plus round labels for sticker paper.',
        image: '/store/xmas-gift-tags.webp',
        specs: ['12 designs', 'Editable', 'A4 and US Letter'],
        prices: {
          INR: { amount: 149, href: 'https://topmate.io/mcreatik_digital_store/2467933' },
          USD: { amount: 5.99, href: 'https://www.etsy.com/listing/4643946434/editable-christmas-gift-tags-and-labels' },
        },
      },
    ],
  },
]

export const ALBUM_PSD_ENQUIRY_MESSAGE =
  "Hi McreatiK, I'm interested in your wedding album PSD templates. Please let me know when they're available."

export const STORE_FAQ = [
  {
    q: 'How do I get my files?',
    a: 'Right after you pay, the checkout gives you the download. Save the files to your phone or computer and print them whenever you like.',
  },
  {
    q: 'Should I pay in rupees or dollars?',
    a: 'Pick ₹ if you are in India: you pay on Topmate. Pick $ anywhere else: you pay on Etsy. The files are the same either way.',
  },
  {
    q: 'Which paper size do I print on?',
    a: 'Every pack has A4 files (the size used in India) and US Letter files. Print at 100% or "actual size" so nothing gets cut off.',
  },
  {
    q: 'Can I print at a print shop?',
    a: 'Yes. Take the PDF to any print shop on your phone or a pen drive. The printables are for your own personal use.',
  },
]

export function formatPrice(currency, amount) {
  if (currency === 'INR') return `₹${amount.toLocaleString('en-IN')}`
  return `$${amount.toFixed(2)}`
}

/* What a bundle saves against buying the items it includes one by one,
   in the given currency. Null for a product that isn't a bundle. */
export function bundleSaving(collection, product, currency) {
  if (!product.includes) return null
  const parts = product.includes.map((id) => collection.products.find((p) => p.id === id))
  const separately = parts.reduce((sum, p) => sum + p.prices[currency].amount, 0)
  const saving = Math.round((separately - product.prices[currency].amount) * 100) / 100
  return { parts, separately, saving }
}
