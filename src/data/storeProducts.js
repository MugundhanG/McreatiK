/* ============================================
   storeProducts
   The printables McreatiK sells on Topmate (INR,
   for buyers in India) and Etsy (USD, for buyers
   everywhere else). The storefront lists them here
   and sends each buyer to the checkout that suits
   their currency, so mcreatik.com never has to
   take the payment itself.

   To add a product: add an entry to the right
   collection, put a square image in /public/store,
   and paste both listing links. Prices must match
   the live listings (read Dec 19, 2026).
   ============================================ */

export const STORE_COLLECTIONS = [
  {
    key: 'new-year',
    eyebrow: 'New Year 2027',
    title: 'Start 2027 organised',
    subtitle: 'Party games for the 31st, a full 2027 planner and a goal-setting kit. Print at home or fill in on screen.',
    products: [
      {
        id: 'ny-bundle',
        name: 'New Year 2027 Bundle',
        description: 'All three New Year products in one download: party games, the 2027 planner and the reset kit.',
        highlight: 'Best value',
        image: '/store/ny-bundle.webp',
        inr: { price: 599, href: 'https://topmate.io/mcreatik_digital_store/2468142' },
        usd: { price: 13.99, href: 'https://www.etsy.com/listing/4643972829/new-year-2027-bundle-nye-party-games' },
      },
      {
        id: 'ny-party-games',
        name: "New Year's Eve Party Games 2027",
        description: '15 printable games for the 31st: trivia, bingo, charades and countdown cards for kids and adults.',
        image: '/store/ny-party-games.webp',
        inr: { price: 299, href: 'https://topmate.io/mcreatik_digital_store/2468102' },
        usd: { price: 5.99, href: 'https://www.etsy.com/listing/4643965508/new-years-eve-party-games-2027-printable' },
      },
      {
        id: 'ny-planner',
        name: '2027 Planner (Printable + Digital)',
        description: 'Monthly, weekly and daily pages, Sunday or Monday start, A4 and US Letter, plus a tablet version.',
        image: '/store/ny-planner.webp',
        inr: { price: 349, href: 'https://topmate.io/mcreatik_digital_store/2468117' },
        usd: { price: 6.99, href: 'https://www.etsy.com/listing/4643966072/2027-planner-printable-monthly-weekly' },
      },
      {
        id: 'ny-reset-kit',
        name: 'New Year Reset Kit 2027',
        description: 'Year in review, vision board bingo and a goal plan, ready to print or fill in on screen.',
        image: '/store/ny-reset-kit.webp',
        inr: { price: 299, href: 'https://topmate.io/mcreatik_digital_store/2468128' },
        usd: { price: 5.99, href: 'https://www.etsy.com/listing/4643972455/2027-goal-setting-printable-vision-board' },
      },
    ],
  },
  {
    key: 'christmas',
    eyebrow: 'Christmas',
    title: 'Christmas printables',
    subtitle: 'Download tonight, print at home and use them this Christmas.',
    products: [
      {
        id: 'xmas-mega-bundle',
        name: 'Christmas Printables Mega Bundle',
        description: 'The party games, the kids activity pack and the gift tags together in one download.',
        highlight: 'Best value',
        image: '/store/xmas-mega-bundle.webp',
        inr: { price: 499, compareAt: 697, href: 'https://topmate.io/mcreatik_digital_store/2467941' },
        usd: { price: 14.99, href: 'https://www.etsy.com/listing/4643952747/christmas-printables-mega-bundle-party' },
      },
      {
        id: 'xmas-party-games',
        name: 'Christmas Party Games Bundle',
        description: 'Trivia with answer key, bingo, charades, Would You Rather and more for family and office parties.',
        image: '/store/xmas-party-games.webp',
        inr: { price: 299, href: 'https://topmate.io/mcreatik_digital_store/2467913' },
        usd: { price: 9.99, href: 'https://www.etsy.com/listing/4643944912/christmas-party-games-bundle-printable' },
      },
      {
        id: 'xmas-kids-pack',
        name: 'Kids Christmas Activity Pack',
        description: 'Letter to Santa, an editable Nice List certificate, word searches, mazes and colouring pages.',
        image: '/store/xmas-kids-pack.webp',
        inr: { price: 249, href: 'https://topmate.io/mcreatik_digital_store/2467932' },
        usd: { price: 7.99, href: 'https://www.etsy.com/listing/4643945810/kids-christmas-activity-pack-letter-to' },
      },
      {
        id: 'xmas-gift-tags',
        name: 'Christmas Gift Tags and Labels',
        description: '12 editable To/From tag designs plus round labels for sticker paper.',
        image: '/store/xmas-gift-tags.webp',
        inr: { price: 149, href: 'https://topmate.io/mcreatik_digital_store/2467933' },
        usd: { price: 5.99, href: 'https://www.etsy.com/listing/4643946434/editable-christmas-gift-tags-and-labels' },
      },
    ],
  },
]

export const ALBUM_PSD_ENQUIRY_MESSAGE =
  "Hi McreatiK, I'm interested in your wedding album PSD templates. Please let me know when they're available."
