/* The album enquiry: same email service as the Tech and Studios forms. Also shown on the main page. Their email
   template has fixed fields, so the album details travel in the message. */
import React, { useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import WhatsAppCta from './WhatsAppCta'
import { ALBUM_CATEGORIES, ALBUM_SIZES } from '../../data/albums'
import { useForm } from '../../hooks/useForm'

const INITIAL_VALUES = {
  name: '', studio: '', phone: '', email: '', albumEvent: '', albumSize: '', sheetCount: '', sheetStyle: '', neededBy: '', photosLink: '', message: '',
}

const SIZES = [...ALBUM_SIZES.map(([height, width]) => `${height} × ${width} inches`), 'Custom size', 'Not sure yet']
const STYLES = ['Standard', 'Creative', 'A mix of both', 'Not sure yet']

async function send(data) {
  const details = [
    ['Studio', data.studio],
    ['Event', data.albumEvent],
    ['Album size', data.albumSize],
    ['Number of sheets', data.sheetCount],
    ['Sheet style', data.sheetStyle],
    ['Needed by', data.neededBy.split('-').reverse().join('-')],
    ['Photos', data.photosLink],
    ['Notes', data.message],
  ]
  const result = await emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    {
      from_name: data.name,
      from_email: data.email,
      phone: data.phone,
      service: `Album design: ${data.albumEvent}`,
      message: details.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`).join('\n'),
      department: 'McreatiK Albums',
    },
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  )
  if (result.status !== 200) throw new Error('Failed to send')
}

/** Today on the visitor's own calendar, as a date input wants it. */
const today = () => new Date().toLocaleDateString('en-CA')

export default function EnquiryForm({ className = 'bg-(--card) p-6 sm:p-8' }) {
  const formRef = useRef(null)
  const { values, errors, isSubmitting, submitStatus, handleChange, handleBlur, handleSubmit } = useForm(INITIAL_VALUES, send, 'albums_enquiry')

  const submit = useCallback((e) => {
    handleSubmit(e)
    // After the errors are on screen, go to the first one.
    setTimeout(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus())
  }, [handleSubmit])

  const field = (name, label, { as: Tag = 'input', options, required, className = '', ...props } = {}) => {
    const id = `album-enquiry-${name}`
    const error = errors[name]
    return (
      <div className={className}>
        <label htmlFor={id} className="mb-1.5 block text-[15px] font-medium">
          {label}{!required && <span className="font-normal text-(--card-muted)"> (optional)</span>}
        </label>
        <Tag
          id={id}
          name={name}
          value={values[name]}
          onChange={handleChange}
          onBlur={handleBlur}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="album-field"
          {...props}
        >
          {options && [<option key="" value="">Choose one</option>, ...options.map((option) => <option key={option}>{option}</option>)]}
        </Tag>
        {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-(--card-error,#B3261E)">{error}</p>}
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate aria-label="Album enquiry" className={`grid gap-5 text-(--card-ink) sm:grid-cols-2 ${className}`}>
      {field('name', 'Your name', { required: true, autoComplete: 'name', maxLength: 100 })}
      {field('studio', 'Studio name', { autoComplete: 'organization', maxLength: 120 })}
      {field('phone', 'WhatsApp number', { required: true, type: 'tel', autoComplete: 'tel' })}
      {field('email', 'Email', { required: true, type: 'email', autoComplete: 'email' })}
      {field('albumEvent', 'Event', { as: 'select', required: true, options: [...ALBUM_CATEGORIES, 'Other'] })}
      {field('albumSize', 'Album size', { as: 'select', options: SIZES })}
      {field('sheetCount', 'Number of sheets', { type: 'number', inputMode: 'numeric', min: 1, max: 300, placeholder: 'e.g. 30' })}
      {field('sheetStyle', 'Sheet style', { as: 'select', options: STYLES })}
      {field('neededBy', 'Needed by', { type: 'date', min: today() })}
      {field('photosLink', 'Link to your photos', { type: 'url', placeholder: 'Google Drive or any storage link', maxLength: 500 })}
      {field('message', 'Anything else we should know', { as: 'textarea', rows: 4, maxLength: 2000, className: 'sm:col-span-2' })}

      <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={isSubmitting} className="min-h-12 w-full cursor-pointer rounded-md bg-(--card-button,var(--card-ink)) px-7 font-medium text-(--card) transition-opacity hover:opacity-90 disabled:cursor-default disabled:opacity-60 sm:w-auto">
          {isSubmitting ? 'Sending…' : 'Send enquiry'}
        </button>
        <p className="text-sm text-(--card-muted)">By sending, you agree to our <Link to="/privacy" className="underline">Privacy Policy</Link>.</p>
      </div>
      <div role="status" className="font-medium empty:hidden sm:col-span-2">
        {submitStatus === 'success' && 'Enquiry sent. We will reply on WhatsApp or by email.'}
        {submitStatus === 'error' && (
          <div className="flex flex-col items-start gap-3">
            <p>Your enquiry was not sent. Try again, or message us on WhatsApp instead.</p>
            <WhatsAppCta className="px-5 py-2.5 text-sm" />
          </div>
        )}
      </div>
    </form>
  )
}
