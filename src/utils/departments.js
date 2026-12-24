/* ============================================
   departments
   The McreatiK businesses, listed once. Every
   site's "Our other services" menu and footer
   links come from here.
   ============================================ */

import { FiAperture, FiBook, FiCamera, FiCode, FiPackage } from 'react-icons/fi'

export const DEPARTMENTS = [
  { label: 'McreatiK Tech', href: '/tech', icon: FiCode, description: 'Websites for growing businesses' },
  { label: 'McreatiK Studios', href: '/studios', icon: FiCamera, description: 'Wedding and event photography in Chennai' },
  { label: 'McreatiK Albums', href: '/albums', icon: FiBook, description: 'Album design for photography studios' },
  { label: 'Instant Memories', href: '/instant-memories', icon: FiAperture, description: 'Live QR photo galleries for events' },
  { label: 'McreatiK Digital Store', href: '/store', icon: FiPackage, description: 'Ready-made digital products' },
]

/** The menu group a site shows for every business except its own. */
export const otherServices = (ownHref) => ({
  label: 'Our other services',
  items: DEPARTMENTS.filter(({ href }) => href !== ownHref),
})
