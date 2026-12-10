/* ============================================
   Instant Memories — "How it works" story
   One event told from initial setup to album
   selection for /studios/instant-memories/how-it-works.
   Written for every kind of event; names appear
   only inside the example screens. Every feature
   shown is one the app has today (keep it that
   way when editing).
   ============================================ */

export const STORY_STUDIO = 'Your Studio'

/* Who each chapter is about. Photographer chapters sit text-left,
   guest chapters text-right. */
export const STORY_ROLES = {
  photographer: { label: 'Photographer' },
  guest: { label: 'Guests' },
  couple: { label: 'Couple or family' },
}

export const STORY_ACTS = [
  {
    id: 'before',
    label: 'Act I',
    title: 'Before the event',
    sub: 'Two weeks out, and the hour before the guests arrive.',
    tone: 'light',
    chapters: [
      {
        id: 'create-event',
        who: 'photographer',
        time: 'Mon · 2 weeks before',
        title: ['It starts with', 'one event.'],
        body: 'The photographer creates the event in the studio dashboard: names, date, and the studio’s logo and Instagram already on it. Every event has a live guest gallery and a private couple’s gallery, and its own QR code.',
        tag: 'Events & QR code',
        mock: 'newEvent',
      },
      {
        id: 'board',
        who: 'photographer',
        time: 'Fri · 2 days before',
        title: ['The board goes', 'to the printer.'],
        body: 'Next comes the 18×24 in studio board in Cream, Dark or White, plus the event card for its frame and a small card for every table. All print-ready, with the QR code on each.',
        tag: 'Studio board & table cards',
        mock: 'board',
      },
      {
        id: 'cameras',
        who: 'photographer',
        time: 'Event day · 5:40 AM',
        title: ['One laptop,', 'three cameras.'],
        body: 'At the venue the photographer opens the Instant Memories uploader on a laptop, adds each camera by name and gets a code for it. Up to four cameras can share one laptop.',
        tag: 'Uploader · Windows & Mac',
        mock: 'uploader',
      },
    ],
  },
  {
    id: 'event',
    label: 'Act II',
    title: 'The event day',
    sub: 'The photographer keeps shooting. The guests watch it arrive.',
    tone: 'dark',
    chapters: [
      {
        id: 'upload',
        who: 'photographer',
        time: '7:42 AM',
        title: ['The most precious moment,', 'in seconds.'],
        body: 'Each frame goes from the camera to the laptop over Wi-Fi. The laptop makes a light, sharp copy and uploads it. When the venue’s internet drops, photos wait in the queue and go up the moment it’s back. If the connection changes, the uploader sounds an alarm, and the studio gets an email if photos stop arriving.',
        tag: 'Live upload · offline queue',
        mock: 'uploads',
      },
      {
        id: 'scan',
        who: 'guest',
        time: '7:43 AM',
        title: ['Guests scan the', 'card on their table.'],
        body: 'The gallery opens in their phone’s browser: no app, no sign-up, no name or number. New photos appear on their own while the page is open.',
        tag: 'Live guest gallery',
        mock: 'livePhone',
      },
      {
        id: 'find',
        who: 'guest',
        time: '7:55 AM',
        title: ['Finding their', 'own photos.'],
        body: 'A guest taps Find my photos, takes one selfie, and sees only the photos they are in. New ones keep appearing on their own through the day.',
        tag: 'Find my photos',
        mock: 'findMyPhotos',
      },
      {
        id: 'share',
        who: 'guest',
        time: '8:05 AM',
        title: ['Sent to', 'family.'],
        body: 'Guests open a photo and tap Share to send it to family who couldn’t come, or Download to keep it. Every photo they share carries the studio’s logo in the corner.',
        tag: 'Save & share',
        mock: 'viewer',
      },
      {
        id: 'pause',
        who: 'photographer',
        time: '8:15 AM',
        title: ['A private moment', 'stays private.'],
        body: 'During a private ritual or moment, the photographer pauses one camera from the dashboard. Nothing it shoots while paused reaches the gallery. A photo better left unseen? Hide it, and it leaves every open gallery at once.',
        tag: 'Pause a camera · hide a photo',
        mock: 'control',
      },
      {
        id: 'follow',
        who: 'guest',
        time: '8:40 AM',
        title: ['And guests find', 'the studio.'],
        body: 'After guests save a photo, the gallery invites them to follow the studio on Instagram. Everyone knows who took the photos.',
        tag: 'Your brand on every phone',
        mock: 'follow',
      },
    ],
  },
  {
    id: 'after',
    label: 'Act III',
    title: 'The days after',
    sub: 'Album selection, the originals, and how the day went.',
    tone: 'cream',
    chapters: [
      {
        id: 'picks',
        who: 'couple',
        time: 'Day 2',
        title: ['Picking the', 'album photos.'],
        body: 'The couple or family log in to their own private gallery, see every photo by moment, and tap to choose album favourites. The photographer sees the picks as they make them.',
        tag: 'Client portal · album picks',
        mock: 'couple',
      },
      {
        id: 'zip',
        who: 'couple',
        time: 'Day 5',
        title: ['Full quality,', 'in one download.'],
        body: 'The photographer adds the edited full-quality photos from the dashboard. The couple or family download everything as a ZIP, or just their picks, and watch the percentage climb.',
        tag: 'Full-quality ZIP downloads',
        mock: 'zip',
      },
      {
        id: 'insights',
        who: 'photographer',
        time: 'A week later',
        title: ['Proof that', 'it worked.'],
        body: 'The dashboard shows how many guests opened the gallery, scanned the QR, viewed, saved and shared photos, hour by hour, and which photos they loved most. The studio downloads a one-page report, as an image or PDF, to send the couple.',
        tag: 'Guest insights',
        mock: 'insights',
      },
    ],
  },
  {
    id: 'later',
    label: 'Act IV',
    title: 'Months later',
    sub: 'Galleries stay open as long as the plan does.',
    tone: 'sage',
    chapters: [
      {
        id: 'keep',
        who: 'photographer',
        time: 'Any time after',
        title: ['Open as long as', 'the plan is.'],
        body: 'Galleries stay open as long as the studio keeps its plan, with unlimited events. Need space? Delete the photos from old events or move up a plan. If a plan ends, uploads pause, galleries stay open 15 days and then go offline, and photos are deleted after 30 days. Renewing restores everything.',
        tag: 'Plans & storage',
        mock: 'keep',
      },
    ],
  },
]

/* The five main moments, from initial setup to album selection. */
export const STORY_MOMENTS = [
  { chapters: '01 · 02', name: 'Initial setup', body: 'Create the event, get its QR code, and print the studio board and table cards.' },
  { chapters: '03', name: 'Cameras connected', body: 'The uploader on Windows or Mac, up to 4 cameras per laptop.' },
  { chapters: '04 – 07', name: 'Live on every phone', body: 'Photos reach guests in seconds. They scan, watch, find their own photos with one selfie, download and share.' },
  { chapters: '08 · 09', name: 'Studio in control', body: 'Pause a camera, hide a photo, and your brand on every phone.' },
  { chapters: '10 – 13', name: 'Album selection', body: 'Album picks, full-quality ZIP downloads, guest insights, open as long as your plan.' },
]

export const STORY_FAQ = [
  { question: 'Which events is it for?', answer: 'Any event with guests: weddings, receptions, engagements, birthdays, baby showers, traditional functions and corporate events.' },
  { question: 'Do guests need to install anything?', answer: 'No. They scan the QR code and the gallery opens in their phone’s browser, with no sign-up and no name or number asked.' },
  { question: 'How soon do guests see a photo?', answer: 'Usually within seconds to a minute of it being taken. If the venue internet drops, photos wait on the laptop and upload when it’s back.' },
  { question: 'Do my RAW files get uploaded?', answer: 'No. During the event only a light gallery copy is sent. You add full-quality JPEGs for the client from the dashboard later.' },
  { question: 'Can guests find their own photos?', answer: 'Yes, with Find my photos. A guest takes one selfie and sees only the photos they’re in, and new ones appear by themselves. It is included with Pro and Studio and switched on per event. Face data is processed in India and deleted with the gallery.' },
  { question: 'Is my studio’s branding on everything?', answer: 'Your studio name, logo and Instagram are on the guest gallery, the client’s gallery, the printed board and cards, and the guides you share.' },
  { question: 'Can I stop photos going live during private moments?', answer: 'Yes. Pause a camera from the uploader or the dashboard, and hide or delete any photo; it disappears from every open gallery immediately.' },
]
