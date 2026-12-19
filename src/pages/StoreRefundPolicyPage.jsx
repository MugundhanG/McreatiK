/* ============================================
   StoreRefundPolicyPage
   Refund & cancellation policy for the Digital Store's
   instant-download products, whether bought on Topmate,
   Etsy or mcreatik.com's own Razorpay checkout. Linked
   from the footer and the cart's checkout button, and
   still the visible policy Razorpay's KYC review needs.
   ============================================ */

import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import StorePageShell from '../components/layout/StorePageShell'
import StoreSectionHeading from '../components/store/StoreSectionHeading'
import { useSEO } from '../hooks/useSEO'
import { seoFor } from '../seo/routes'

const SECTIONS = [
  {
    heading: 'What you’re buying',
    body: [
      'Everything in the McreatiK Digital Store is a digital file, such as a printable PDF or a template. Nothing is shipped, and your files are ready to download as soon as your payment goes through.',
      'You can buy in two ways:',
    ],
    list: [
      'Printables (planners, party kits, kids activities): you pay in rupees on Topmate or in US dollars on Etsy, and download from that checkout.',
      'Templates for photographers and businesses: you fill in your details, preview the document and pay in rupees here on mcreatik.com, through Razorpay.',
    ],
    after: 'Each product shows its preview images, page count and paper sizes before you buy, so please check them before you pay.',
  },
  {
    heading: 'Cancellations',
    body: [
      'You can leave any checkout before your payment completes, with no charge and nothing to cancel.',
      'Once a payment is completed, the order can’t be cancelled, because the files are delivered to you straight away.',
    ],
  },
  {
    heading: 'Refunds',
    body: [
      'Because the files are delivered instantly, we can’t offer refunds for a change of mind, for buying the wrong paper size, or for details you typed and confirmed in a template’s preview before paying.',
      'You are entitled to a full refund, or a replacement file if you prefer, if any of these happen:',
    ],
    list: [
      'You were charged but didn’t receive a download.',
      'You were charged more than once for the same order.',
      'A file is damaged, won’t open, or isn’t the product described on its listing.',
    ],
    after: 'Contact us within 7 days of your purchase and we’ll put it right.',
  },
  {
    heading: 'How to ask for a refund',
    body: [
      'Email connect@mcreatik.com with what went wrong and where you bought it. We aim to reply within 2 business days.',
    ],
    list: [
      'Bought on Topmate: include the email address you used at checkout and your Topmate receipt.',
      'Bought on Etsy: include your Etsy order number, or message the McreatiK shop on Etsy. Etsy’s own purchase protection also applies to Etsy orders.',
      'Bought on mcreatik.com: include your order ID.',
    ],
    after: 'Approved refunds go back through the platform you paid on, to your original payment method. They usually show up within 5 to 7 business days, depending on your bank.',
  },
  {
    heading: 'Changes to this policy',
    body: [
      'We may update this policy from time to time. The version in place on the day you bought is the one that applies to your order.',
    ],
  },
]

export default function StoreRefundPolicyPage() {
  useSEO(seoFor('/store/refund-policy'))

  return (
    <StorePageShell>
      <section className="px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <div className="max-w-3xl mx-auto">
          <StoreSectionHeading
            align="left"
            eyebrow="Policy"
            title="Refund & Cancellation Policy"
            subtitle="Last updated 19 December 2026. Applies to every Digital Store purchase, on Topmate, Etsy or mcreatik.com."
          />

          <div className="mt-12 space-y-10">
            {SECTIONS.map((section, index) => (
              <motion.div
                key={section.heading}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#17151f] mb-3">
                  {section.heading}
                </h2>
                <div className="space-y-3">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-[#4b4a55] text-base leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.list && (
                  <ul className="mt-3 space-y-2 list-disc list-outside pl-5">
                    {section.list.map((item) => (
                      <li key={item} className="text-[#4b4a55] text-base leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {section.after && (
                  <p className="mt-3 text-[#4b4a55] text-base leading-relaxed">{section.after}</p>
                )}
              </motion.div>
            ))}
          </div>

          <p className="mt-14 text-sm text-[#17151f]/60">
            Questions? <Link to="/" className="font-semibold text-[var(--store-accent-text)]">Back to home</Link> or email{' '}
            <a href="mailto:connect@mcreatik.com" className="font-semibold text-[var(--store-accent-text)]">
              connect@mcreatik.com
            </a>
            .
          </p>
        </div>
      </section>
    </StorePageShell>
  )
}
