/* ============================================
   StoreRange
   The five kinds of product the store is built
   around, and which of them can be bought today.
   A kind with products links to them; a kind still
   being made says "Coming soon" and is never shown
   as if it were for sale.
   ============================================ */

import { FiCalendar, FiGift, FiSmile, FiImage, FiFileText } from 'react-icons/fi'

export default function StoreRange({ onShop, hasAgreements }) {
  const kinds = [
    {
      key: 'planners',
      icon: FiCalendar,
      name: 'Planners and trackers',
      text: 'Year planners and resolution kits to plan the life you want, with habit trackers on the way.',
      action: { label: 'Shop planners', onClick: () => onShop('new-year') },
    },
    {
      key: 'festivals',
      icon: FiGift,
      name: 'Festival party kits',
      text: 'Party games and gift tags for Christmas and New Year, with planners and trackers for more festivals on the way.',
      action: { label: 'Shop party kits', onClick: () => onShop('all') },
    },
    {
      key: 'kids',
      icon: FiSmile,
      name: 'Kids activities',
      text: 'Puzzles, mazes, colouring and activity sheets that keep young minds busy and thinking.',
      action: { label: 'Shop kids activities', onClick: () => onShop('christmas') },
    },
    {
      key: 'albums',
      icon: FiImage,
      name: 'Album PSD templates',
      text: 'Ready wedding album layouts for Photoshop that make album design faster.',
      action: { label: 'Coming soon', href: '#album-templates' },
    },
    {
      key: 'business',
      icon: FiFileText,
      name: 'Quotations and agreements',
      text: 'Fill-in templates that help photographers and small businesses look professional.',
      action: hasAgreements
        ? { label: 'See agreements', href: '#photographers', note: 'Quotations coming soon' }
        : { label: 'Coming soon', href: '#photographers-soon' },
    },
  ]

  return (
    <section aria-labelledby="store-range-title" className="pb-16">
      <h2 id="store-range-title" className="font-display text-xl font-bold tracking-tight text-[#0A1128]">
        What you&apos;ll find here
      </h2>
      <ul className="mt-6 grid gap-x-6 gap-y-8 border-t border-[#0A1128]/15 pt-6 sm:grid-cols-2 lg:grid-cols-5">
        {kinds.map(({ key, icon: Icon, name, text, action }) => {
          const soon = action.label === 'Coming soon'
          return (
            <li key={key} className="flex flex-col">
              <Icon className="h-5 w-5 text-[var(--store-accent-text)]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-semibold text-[#0A1128]">{name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#55576B]">{text}</p>
              <div className="mt-auto pt-3 text-sm">
                {soon ? (
                  <span className="inline-block rounded-full bg-[#0A1128]/[0.06] px-2.5 py-1 text-xs font-medium text-[#3E4057]">
                    Coming soon
                  </span>
                ) : action.onClick ? (
                  <button
                    type="button"
                    onClick={action.onClick}
                    className="store-focus rounded font-semibold text-[var(--store-accent-text)] underline decoration-[var(--store-accent-text)]/40 underline-offset-4 hover:decoration-[var(--store-accent-text)]"
                  >
                    {action.label}
                  </button>
                ) : (
                  <a
                    href={action.href}
                    className="store-focus rounded font-semibold text-[var(--store-accent-text)] underline decoration-[var(--store-accent-text)]/40 underline-offset-4 hover:decoration-[var(--store-accent-text)]"
                  >
                    {action.label}
                  </a>
                )}
                {action.note ? <p className="mt-1 text-xs text-[#55576B]">{action.note}</p> : null}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
