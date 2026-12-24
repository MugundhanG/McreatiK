/* "Our other services" as a row of links, for the Tech, Studios and Store footers.
   Colours come from the footer it sits in. */
import { Link } from 'react-router-dom'

export default function OtherServicesLinks({ group, className = '', linkClassName = '' }) {
  return (
    <nav aria-label={group.label} className={`flex flex-col gap-x-6 gap-y-1 text-sm sm:flex-row sm:flex-wrap sm:items-center ${className}`}>
      <p className="font-semibold">{group.label}</p>
      <ul className="flex flex-wrap gap-x-6">
        {group.items.map(({ label, href }) => (
          <li key={href}><Link to={href} className={`inline-block py-2 transition-colors ${linkClassName}`}>{label}</Link></li>
        ))}
      </ul>
    </nav>
  )
}
