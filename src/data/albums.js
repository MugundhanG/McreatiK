/* ============================================
   McreatiK Albums: content for /albums.
   Prices and FAQ also feed the page's structured
   data (src/seo/structuredData.js), so edit them
   here only.

   Portfolio: the albums come from the admin
   (Album samples). ALBUM_SAMPLES shows until they
   arrive, and stays if the server can't be
   reached. The admin's first three albums use the
   same files, so keep them in public/albums/.
   ============================================ */

export const ALBUMS_PATH = '/albums'
export const ALBUMS_WHATSAPP_MESSAGE = "Hi, I'd like to know about McreatiK Albums"

export const ALBUM_CATEGORIES = ['Wedding', 'Reception', 'Couples', 'Birthday', 'Baby shower', 'Pre/Post wedding']

const CATEGORY_NAMES = {
  WEDDING: 'Wedding', RECEPTION: 'Reception', COUPLES: 'Couples', BIRTHDAY: 'Birthday', BABY_SHOWER: 'Baby shower', PRE_POST_WEDDING: 'Pre/Post wedding',
}

/* Files that ship with this site get a relative link, so they match the built-in lists and don't load twice. */
const onThisSite = (url) => url.replace('https://mcreatik.com/', '/')

/** One album from the admin, in the shape of ALBUM_SAMPLES. */
export function toAlbum({ title, category, sheets }) {
  const name = CATEGORY_NAMES[category]
  return {
    title,
    category: name,
    sheets: sheets.map(({ url, altText }, i) => ({
      src: onThisSite(url),
      alt: altText || `${name} album sheet ${i + 1}: ${title}`,
    })),
  }
}

/* One album per event, the same as in the Studios albums. The first sheet is the cover. */
export const ALBUM_SAMPLES = [
  { title: 'MK Wedding', category: 'WEDDING', file: 'mk-wedding', count: 15 },
  { title: 'Rajesh & Cithra Wedding', category: 'WEDDING', file: 'rajesh-cithra-wedding', count: 13 },
  { title: "Krishi's 1st Birthday", category: 'BIRTHDAY', file: 'krishi-birthday', count: 13 },
].map(({ file, count, ...album }) => toAlbum({
  ...album,
  sheets: Array.from({ length: count }, (_, i) => ({ url: `/albums/${file}-${String(i + 1).padStart(2, '0')}.webp` })),
}))

/* The hero and the sheets in "Why studios choose us" come from the admin too (Albums page
   pictures); these show if the server can't be reached. Each hero file has a smaller
   "-s.webp" twin for phones and a tiny blurred "-b.webp" one for the mirror below it. */
export const ALBUM_HERO_SHEETS = [
  { file: 'hero-1', alt: 'Open wedding album: bride smiling at the groom, both in flower garlands' },
  { file: 'hero-2', alt: 'Open wedding album: bride and groom on a balcony' },
  { file: 'hero-3', alt: 'Open birthday album: a baby in a yellow dress among blue balloons' },
  { file: 'hero-4', alt: 'Open wedding album: bridal portraits, one in black and white' },
].map(({ file, alt }) => ({ src: `/albums/${file}.webp`, small: `/albums/${file}-s.webp`, mirror: `/albums/${file}-b.webp`, alt }))

/* One ceremony, three sheets: the proof beside "consistent colour". */
export const ALBUM_CEREMONY = ['/albums/ceremony-1.webp', '/albums/ceremony-2.webp', '/albums/wedding-6.webp']

export const ALBUM_PAGE_PICTURES = { hero: ALBUM_HERO_SHEETS, reasons: ALBUM_CEREMONY }

/** The admin's answer in the shape of ALBUM_PAGE_PICTURES. An uploaded sheet has one file for every use. */
export function toPagePictures({ hero, reasons }) {
  return {
    hero: hero.map(({ url, altText }, i) => {
      const src = onThisSite(url)
      return ALBUM_HERO_SHEETS.find((sheet) => sheet.src === src)
        ?? { src, small: src, mirror: src, alt: altText || `Open album designed by McreatiK, sheet ${i + 1}` }
    }),
    reasons: reasons.map(({ url }) => onThisSite(url)),
  }
}

/* Sheet sizes in inches, drawn to scale beside "your lab's size". */
export const ALBUM_SIZES = [[12, 36], [12, 30], [12, 24], [10, 30], [10, 24], [8, 24]]

export const ALBUM_MINIMUM = 1500 // rupees per album

export const ALBUM_PRICES = [
  { name: 'Standard', price: 60, detail: 'Ready layouts', src: '/albums/standard.webp', alt: 'Standard sheet: two framed ceremony photos side by side' },
  { name: 'Creative sheet', price: 100, detail: 'Artistic spreads', src: '/albums/wedding-1.webp', alt: 'Creative sheet: curved photo, verse and layered frames on deep red' },
]

export const ALBUM_STEPS = [
  { title: 'Send your photos', text: 'Share them on Google Drive or any storage link.' },
  { title: 'We design the album', text: 'Your photos, laid out sheet by sheet at your album size.' },
  { title: 'You review and request changes', text: 'Look through the spreads and tell us what to change.' },
  { title: 'Receive print-ready files', text: 'High-resolution JPGs you can send straight to your lab.' },
]

export const ALBUM_REASONS = [
  { title: 'Fast turnaround', text: 'Client waiting? Rush delivery gets the album to you within 48 hours.' },
  { title: 'Consistent colour across spreads', text: 'Photos from different cameras and lighting sit together from the first sheet to the last.' },
  { title: 'Print-ready files at your lab’s size', text: 'Tell us the size your lab prints. The files arrive ready to send.' },
]

export const ALBUMS_FAQ = [
  {
    question: 'What album sizes do you design for?',
    answer: '12x36, 12x30, 12x24, 10x30, 10x24 and 8x24 inches, and custom sizes. Tell us the size your lab prints and we design to it.',
  },
  {
    question: 'What file format will I receive?',
    answer: 'High-resolution JPG files, one for each sheet, ready to send to your lab.',
  },
  {
    question: 'How long does an album take?',
    answer: 'It depends on the number of sheets. We confirm a delivery date on WhatsApp before we start. If you need it sooner, rush delivery within 48 hours costs 25% extra.',
  },
  {
    question: 'How does payment work?',
    answer: 'You pay by the sheet: ₹60 for Standard and ₹100 for Creative, with a minimum of ₹1,500 per album. We confirm the total on WhatsApp before we start. Your first album is 20% off.',
  },
]
