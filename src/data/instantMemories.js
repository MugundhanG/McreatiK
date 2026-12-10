/* ============================================
   Instant Memories — page content
   Copy for /instant-memories: what the live
   event gallery does for studios, couples and
   guests, the plans, and the public FAQ. Every
   claim matches what the app does today; keep
   it that way when editing (McreatiK's internal
   Q&A sheet has the full answers).
   ============================================ */

/* The app (studio accounts, pricing, legal pages). */
export const IM_APP_URL = 'https://im.mcreatik.com'
export const IM_SIGNUP_URL = `${IM_APP_URL}/admin/signup`
export const IM_LOGIN_URL = `${IM_APP_URL}/admin/login`
export const IM_PRICING_URL = `${IM_APP_URL}/pricing`
export const IM_CTA_LABEL = 'Create a studio account: first event free'

export const IM_STEPS = [
  {
    title: 'Shoot as usual',
    body: 'Your camera sends each photo over Wi-Fi straight from a laptop running the Instant Memories uploader for Windows or Mac. Up to 4 cameras can share one laptop.',
  },
  {
    title: 'It appears in seconds',
    body: 'The laptop makes a light, sharp copy and uploads it. Weak venue internet? Photos wait safely in the queue and go up when the connection returns.',
  },
  {
    title: 'Guests scan, and watch',
    body: 'A QR poster at the entrance and on the tables opens your gallery on their phones. No app, no sign-up — new photos simply appear.',
  },
]

export const IM_FOR_STUDIOS = [
  { title: 'Your brand on every phone', body: 'Your studio name, logo and Instagram on the gallery, so every guest sees who took the photos. Your logo is also on every photo guests download or share (you can switch it off per event).' },
  { title: 'Find my photos', body: 'Guests take one selfie and see only their own photos. Optional private gallery. Included with Pro and Studio, switched on per event.' },
  { title: 'Print-ready board and table cards', body: 'Download an 18×24 in studio board in Cream, Dark or White, plus event and table cards with the QR code, ready for the printer.' },
  { title: 'Built for real venues', body: 'Up to 4 cameras on one laptop. An alarm if the connection changes, email alerts if photos stop arriving, and an offline queue for bad internet.' },
  { title: 'You stay in control', body: "Hide, delete or like photos, one or many at once, and guests' phones update instantly. Pause a camera for private moments." },
  { title: 'Album selection, sorted', body: 'Give the couple their own login. They pick album photos, you see the picks live and download them as a ZIP.' },
  { title: 'Live gallery, couple’s gallery, or both', body: 'Every event has a live guest gallery and a private couple’s gallery. Use either or both, even just to deliver photos after the day.' },
  { title: 'Guides with your logo', body: 'Ready-made guides for your couples and guests, with your studio name and logo, to share as a PDF.' },
  { title: 'Proof that it worked', body: 'See how many guests opened the gallery, scanned the QR, viewed, saved and shared photos — and which ones they loved most. Download a one-page guest report as an image or PDF to send the couple.' },
]

export const IM_FOR_COUPLES = [
  { title: 'Your own private login', body: 'All your photos in one place, organised by moment. Install it on your phone like an app.' },
  { title: 'Pick your album photos', body: 'Tap to choose favourites for your album. Your photographer sees your picks straight away — no spreadsheets of file numbers.' },
  { title: 'Full-quality downloads', body: 'Download single photos or everything as a ZIP, including the full-quality originals your studio uploads.' },
  { title: 'Guests find their own photos', body: 'With Find my photos, relatives take one selfie and see just the photos they are in.' },
  { title: 'Family sees it on the day', body: "Relatives who couldn't stand close to the stage see the moments live on their phones." },
]

export const IM_FOR_GUESTS = [
  { title: 'Scan and open', body: 'Point your phone camera at the QR code. The gallery opens in your browser — nothing to install, no name or number asked.' },
  { title: 'Watch it live', body: 'New photos appear on their own while the page is open — no refreshing.' },
  { title: 'Find my photos', body: 'Take one selfie in the gallery and see only the photos you are in, with new ones added as they arrive.' },
  { title: 'Save and share', body: 'Download your favourite photos in one tap, or share them straight to family from your phone.' },
  { title: 'Your privacy respected', body: 'Location is removed from every photo, and anyone can ask for a photo of them to be taken down.' },
]

export const IM_PRIVACY = [
  'Galleries open only with their link or QR code, end in 10 random characters and are hidden from Google.',
  'Location (GPS) data is removed from every photo guests see.',
  'Full-quality originals are private: only the couple and the studio can download them, through links that expire.',
  'Guests never sign up: we collect no names, phone numbers or emails.',
  'Anyone can request a photo removal; we aim to take it down within 3 working days, and the studio can hide it instantly.',
  'Find my photos is optional. Guests agree before taking a selfie, face data is processed in India only to match photos at that event, and it is deleted with the gallery.',
  'Photos are stored with Cloudflare and data with Supabase, encrypted.',
  'Galleries stay open while the studio keeps its plan. If a plan ends, galleries go offline after 15 days and photos are deleted after 30 days.',
]

export const IM_FAQ_TABS = ['Studios', 'Couples', 'Guests']

export const IM_FAQ = [
  /* Studios */
  { tab: 'Studios', question: 'How much does it cost?', answer: 'Your first event is free. After that, choose a plan: Starter ₹999 a month (200 GB), Pro ₹1,999 a month (500 GB, Find my photos for 3 events a month) or Studio ₹3,499 a month (1 TB, Find my photos for 8 events a month). Pay yearly and a year costs the same as 10 months.' },
  { tab: 'Studios', question: 'Is there a free trial?', answer: 'Yes: one free event with 5 GB of storage (about 400 photos), open for 14 days. Nothing to pay, and Find my photos is not included.' },
  { tab: 'Studios', question: 'Is there a limit on events?', answer: 'No. Every plan has unlimited events. Pay as you go, monthly or yearly.' },
  { tab: 'Studios', question: 'What if my storage is full?', answer: 'Delete the photos from old events to free space, or move up a plan. A live event is never cut off mid-day.' },
  { tab: 'Studios', question: 'What if I stop paying?', answer: 'Uploads pause and your galleries stay open for 15 days, then go offline. Photos are deleted after 30 days. Renew before then and everything comes back.' },
  { tab: 'Studios', question: 'How long are photos kept?', answer: 'As long as you keep your plan. You can delete an event’s photos yourself at any time to free space.' },
  { tab: 'Studios', question: 'How do I sign up?', answer: 'Create a studio account yourself with an email code or Continue with Google. Your first event is free.' },
  { tab: 'Studios', question: 'How do I pay?', answer: 'From your dashboard, by UPI QR. Pay monthly or yearly.' },
  { tab: 'Studios', question: 'Which cameras work?', answer: 'Any camera with FTP transfer over Wi-Fi (for example the Canon EOS R6 Mark II). The uploader can also watch a folder, such as a card-reader or tethering folder.' },
  { tab: 'Studios', question: 'Can several photographers upload to one event?', answer: 'Yes. One laptop handles up to 4 cameras, and you can add more laptops. The dashboard shows each camera by name, whether it is online and how many photos it sent.' },
  { tab: 'Studios', question: 'What if the venue internet drops?', answer: 'Nothing is lost. Every photo is saved to the laptop’s queue first and uploads when the connection returns. The uploader sounds an alarm if the connection changes, and you get an email if photos stop arriving.' },
  { tab: 'Studios', question: 'Can I stop a camera during private moments?', answer: 'Yes. Pause a camera from the uploader or the dashboard; nothing it shoots while paused goes to the gallery.' },
  { tab: 'Studios', question: 'Do my RAW files get uploaded?', answer: 'No. During the event only a light gallery copy is sent, so it stays fast. You can add full-quality JPEG originals from the dashboard later for the couple.' },
  { tab: 'Studios', question: 'Can I remove a photo from guests’ phones?', answer: 'Yes. Hide or delete it and it disappears from every open gallery immediately — one photo or many at once.' },
  { tab: 'Studios', question: 'Can guests find their own photos?', answer: 'Yes, with Find my photos. A guest takes one selfie and sees only the photos they’re in, and new ones appear by themselves. It is included with Pro and Studio and switched on per event. Face data is processed in India and deleted with the gallery.' },
  { tab: 'Studios', question: 'Is my logo on the photos guests share?', answer: 'Yes. Every photo guests download or share carries your logo in the corner. You can switch it off for any event. Your couple’s full-quality photos are never marked.' },
  { tab: 'Studios', question: 'Who owns the photos?', answer: 'You and your couple. We only store and show them for your event; we don’t use them for anything else, show ads or sell data.' },
  /* Couples */
  { tab: 'Couples', question: 'How do we get our photos?', answer: 'Your photographer sends you a private login. You see every photo by moment, pick album favourites and download full quality. For help with your login, ask your photographer.' },
  { tab: 'Couples', question: 'Can both of us use the login?', answer: 'Yes — one login for the two of you, on as many phones as you like.' },
  { tab: 'Couples', question: 'Can we download everything at once?', answer: 'Yes, as ZIP files: everything, a category, or just the photos you select.' },
  { tab: 'Couples', question: 'Who else can see our photos?', answer: 'Guests with your QR code see the gallery versions. Only you and your studio can open your login and the full-quality originals.' },
  { tab: 'Couples', question: 'Can we have Instant Memories at our wedding?', answer: 'Yes — book McreatiK Studios for your wedding, or ask your own photographer to create a studio account. Their first event is free.' },
  /* Guests */
  { tab: 'Guests', question: 'Do I need an app?', answer: 'No. Scan the QR code and the gallery opens in your phone’s browser. No sign-up, no name or number.' },
  { tab: 'Guests', question: 'How soon do photos appear?', answer: 'Usually within seconds to a minute of being taken. Keep the page open and new photos appear on their own.' },
  { tab: 'Guests', question: 'Can I save or share photos?', answer: 'Yes. Open a photo and tap Download to save it, or Share to send it from your phone. On some iPhones, press and hold the photo and tap “Save image”.' },
  { tab: 'Guests', question: 'I’m in a photo and want it removed.', answer: 'Open the photo and tap “Request removal”, or email connect@mcreatik.com with the gallery link. We pass it to the studio and aim to remove it within 3 working days.' },
]

/* Plans as the app sells them today (im.mcreatik.com/pricing). Prices
   are configurable in the app: update these whenever they change there. */
export const IM_PLANS = [
  { name: 'Free event', price: 'Free', unit: 'once', points: ['5 GB (about 400 photos)', 'Open 14 days', '1 event'], missing: ['Find my photos'] },
  { name: 'Starter', price: '₹999', unit: 'a month · ₹9,990 a year', points: ['200 GB (about 16,000 photos)', 'Unlimited events'] },
  { name: 'Pro', price: '₹1,999', unit: 'a month · ₹19,990 a year', points: ['500 GB (about 41,000 photos)', 'Unlimited events', 'Find my photos included, 3 events a month'], popular: true },
  { name: 'Studio', price: '₹3,499', unit: 'a month · ₹34,990 a year', points: ['1 TB (about 82,000 photos)', 'Unlimited events', 'Find my photos included, 8 events a month'] },
]
export const IM_PRICE_NOTES = [
  'Unlimited events on every plan. Pay as you go, monthly or yearly: a year costs the same as 10 months.',
  'Galleries stay open as long as you keep your plan, and a live event is never cut off mid-day.',
  'If a plan ends, uploads pause, galleries stay open 15 days and then go offline, and photos are deleted after 30 days. Renewing restores everything.',
  'Pay by UPI QR from your dashboard.',
]

/* "The old way vs Instant Memories" rows for the SaaS landing page. */
export const IM_PROBLEMS = [
  { problem: 'Guests wait weeks.', problemBody: 'By the time photos arrive, the excitement is over.', fix: 'Photos on every phone in seconds.', fixBody: 'Guests see them while the event is still going on.' },
  { problem: 'Your work is invisible.', problemBody: 'Guests share blurry phone shots on WhatsApp, with no credit to the studio.', fix: 'Your logo on every photo they share.', fixBody: 'Every photo guests download or send on WhatsApp carries your studio’s logo, so each share advertises you.' },
  { problem: '“Send me my photos.”', problemBody: 'After every wedding, guests call and message for weeks asking for their photos.', fix: 'They find their own.', fixBody: 'One selfie shows each guest only the photos they’re in.' },
  { problem: 'Album selection is a mess.', problemBody: 'File numbers sent on WhatsApp, spreadsheets, back-and-forth for days.', fix: 'The couple pick in their own gallery.', fixBody: 'You see every pick as they make it.' },
  { problem: 'Delivery by pen drive or Drive link.', problemBody: 'Unbranded, hard to download, and links get forwarded anywhere.', fix: 'A private, branded gallery.', fixBody: 'Full-quality ZIP downloads in one tap.' },
  { problem: 'Venue Wi-Fi lets you down.', problemBody: 'Uploading on the day feels too risky.', fix: 'Nothing is lost.', fixBody: 'Photos wait on the laptop and upload when the internet is back. An alarm sounds if the connection changes, and you get an email if photos stop arriving.' },
  { problem: 'Privacy worries.', problemBody: 'Families don’t want photos public or searchable.', fix: 'Only people with the QR code see them.', fixBody: 'Hidden from Google, with location removed and photo removal on request.' },
]

/* "Find my photos" (AI face search) section of the SaaS landing page. */
export const IM_FIND_POINTS = [
  'One selfie, then it keeps finding: new photos of them appear on their own.',
  'Private gallery option: guests see only their own photos, never the whole event. Ideal for families who value privacy.',
  'Safe: face data is used only to match photos at that event, processed in India, and deleted with the gallery.',
]
export const IM_FIND_PRICE = 'Included with Pro and Studio, switched on per event.'

/* Site paths for the Instant Memories SaaS pages. */
export const IM_HOME = '/instant-memories'
export const IM_HOW = '/instant-memories/how-it-works'
