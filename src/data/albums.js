/* ============================================
   McreatiK Albums: content for /albums.
   Prices and FAQ also feed the page's structured
   data (src/seo/structuredData.js), so edit them
   here only.

   Portfolio: real sheets from the published
   albums. To add one, put a 3:1 WebP (1800×600,
   under 250 KB) in public/albums/ and add a line
   to ALBUM_SPREADS. Every category keeps its
   filter; one without sheets yet says so.
   ============================================ */

export const ALBUMS_PATH = '/albums'
export const ALBUMS_WHATSAPP_MESSAGE = "Hi, I'd like to know about McreatiK Albums"

export const ALBUM_CATEGORIES = ['Wedding', 'Reception', 'Couples', 'Birthday', 'Baby shower', 'Pre/Post wedding']

export const ALBUM_SPREADS = [
  { src: '/albums/wedding-2.webp', category: 'Couples', title: 'Window light portraits', alt: 'Couple album sheet: couple portraits in window light, framed on a dark background' },
  { src: '/albums/birthday-1.webp', category: 'Birthday', title: 'First birthday portraits', alt: 'Birthday album sheet: a baby in a yellow dress among blue balloons' },
  { src: '/albums/wedding-3.webp', category: 'Couples', title: 'Rooftop portraits', alt: 'Couple album sheet: outdoor couple portraits in framed panels' },
  { src: '/albums/wedding-4.webp', category: 'Couples', title: 'Balcony, across both pages', alt: 'Couple album sheet: bride and groom on a balcony, one scene across both pages' },
  { src: '/albums/birthday-2.webp', category: 'Birthday', title: 'Father and daughter', alt: 'Birthday album sheet: a father lifting and kissing the baby' },
  { src: '/albums/wedding-5.webp', category: 'Wedding', title: 'Garlands and family', alt: 'Wedding album sheet: bride with garlands, laughing with family' },
  { src: '/albums/wedding-6.webp', category: 'Wedding', title: 'Muhurtham, with Tamil verse', alt: 'Wedding album sheet: the wedding ceremony with a Tamil verse between the photos' },
  { src: '/albums/wedding-7.webp', category: 'Wedding', title: 'Bridal details', alt: 'Wedding album sheet: bridal portraits with jewellery and mehndi close-ups' },
  { src: '/albums/birthday-3.webp', category: 'Birthday', title: 'Cake cutting', alt: 'Birthday album sheet: the family cutting the cake' },
  { src: '/albums/outdoor-1.webp', category: 'Pre/Post wedding', title: 'Outdoor shoot', alt: 'Pre/Post wedding album sheet: a couple holding hands among greenery, in framed panels' },
]

/* The sheets that turn in the hero: complete 3:1 sheets, with a smaller
   "-s.webp" twin for phones and a tiny blurred "-b.webp" one for the mirror. */
export const ALBUM_HERO_SHEETS = [
  { src: '/albums/hero-1.webp', alt: 'Open wedding album: bride smiling at the groom, both in flower garlands' },
  { src: '/albums/hero-2.webp', alt: 'Open wedding album: bride and groom on a balcony' },
  { src: '/albums/hero-3.webp', alt: 'Open birthday album: a baby in a yellow dress among blue balloons' },
  { src: '/albums/hero-4.webp', alt: 'Open wedding album: bridal portraits, one in black and white' },
]

/* One ceremony, three sheets: the proof beside "consistent colour". */
export const ALBUM_CEREMONY = ['/albums/ceremony-1.webp', '/albums/ceremony-2.webp', '/albums/wedding-6.webp']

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
