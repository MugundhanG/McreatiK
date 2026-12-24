/* A sheet being laid on the table: tips forward and settles flat, once, as it scrolls into view. */
import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function LaySheet({ children, className = '', delay = 0 }) {
  if (useReducedMotion()) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      style={{ transformPerspective: 1400, transformOrigin: '50% 100%' }}
      initial={{ opacity: 0, y: 64, rotateX: 24 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
