import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Check, CircleAlert, CircleCheck, Copy, LoaderCircle, Mail, MapPin, Phone, Send } from 'lucide-react'
import portfolio from '../../data/portfolio'
import { cn } from '../../lib/utils'
import { easeOutExpo } from '../../utils/animations'
import SectionHeading from '../ui/SectionHeading'
import SocialLinks from '../ui/SocialLinks'
import Reveal from '../ui/Reveal'

const { contact, personal } = portfolio

type Field = 'name' | 'email' | 'subject' | 'message'
type FormState = Record<Field, string>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const emptyForm: FormState = { name: '', email: '', subject: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: FormState) {
  const errors: Partial<Record<Field, string>> = {}
  if (!values.name.trim()) errors.name = 'Please tell me your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'That email address doesn’t look right.'
  if (values.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.'
  return errors
}

function ErrorText({ field, message }: { field: Field; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={`${field}-error`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-center gap-1.5 overflow-hidden pt-2 text-sm font-medium text-rose-700"
        >
          <CircleAlert className="size-4 shrink-0" aria-hidden />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${personal.email}`
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
      aria-label={copied ? 'Email address copied' : 'Copy email address'}
      title={copied ? 'Copied!' : 'Copy email'}
    >
      {copied ? <Check className="size-[18px] text-emerald-600" aria-hidden /> : <Copy className="size-[18px]" aria-hidden />}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  )
}

export default function Contact() {
  const [values, setValues] = useState<FormState>(emptyForm)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [usedMailto, setUsedMailto] = useState(false)

  const errors = validate(values)
  const showError = (field: Field) => (touched[field] ? errors[field] : undefined)

  const contactDetails = [
    { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}`, copy: true },
    ...(personal.phone
      ? [{ icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone.replace(/[^+\d]/g, '')}`, copy: false }]
      : []),
    { icon: MapPin, label: 'Location', value: personal.location, href: undefined, copy: false },
  ]

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  const handleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTouched((current) => ({ ...current, [event.target.name]: true }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setTouched({ name: true, email: true, subject: true, message: true })

    const fieldErrors = validate(values)
    const firstInvalid = (Object.keys(fieldErrors) as Field[])[0]
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    // Honeypot: real visitors never fill this hidden field.
    if ((form.elements.namedItem('_gotcha') as HTMLInputElement | null)?.value) return

    setStatus('submitting')

    if (!contact.formEndpoint) {
      // No backend configured: open the visitor's email app with everything pre-filled.
      const subject = values.subject.trim() || `New message from ${values.name.trim()}`
      const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
      window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setUsedMailto(true)
      setStatus('success')
      return
    }

    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error(`Request failed with ${response.status}`)
      setUsedMailto(false)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(emptyForm)
    setTouched({})
    setStatus('idle')
  }

  const inputProps = (field: Field) => ({
    id: field,
    name: field,
    value: values[field],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': showError(field) ? true : undefined,
    'aria-describedby': showError(field) ? `${field}-error` : undefined,
    className: cn('field', showError(field) && 'field-invalid'),
  })

  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-gradient-to-b from-white to-slate-50">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -right-48 top-0 size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(186_230_253/0.45),transparent)]" />
        <div className="absolute -left-48 bottom-0 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(233_213_255/0.45),transparent)]" />
      </div>

      <div className="container-page">
        <SectionHeading
          id="contact-title"
          eyebrow={contact.eyebrow}
          title={contact.title}
          highlight={contact.highlight}
          description={contact.description}
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* Contact information */}
          <Reveal className="min-w-0 space-y-10">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{contact.infoTitle}</h3>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-slate-600">{contact.infoDescription}</p>
            </div>

            <ul className="space-y-4">
              {contactDetails.map((detail) => {
                const content = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                      <detail.icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-slate-600">{detail.label}</span>
                      <span className="block truncate font-semibold text-slate-900">{detail.value}</span>
                    </span>
                  </>
                )
                return (
                  <li
                    key={detail.label}
                    className="group relative flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-primary-200 hover:shadow-lifted"
                  >
                    {detail.href ? (
                      <a href={detail.href} className="flex min-w-0 flex-1 items-center gap-4 after:absolute after:inset-0 after:rounded-2xl">
                        {content}
                      </a>
                    ) : (
                      <div className="flex min-w-0 flex-1 items-center gap-4">{content}</div>
                    )}
                    {detail.copy && <CopyEmailButton />}
                  </li>
                )
              })}
            </ul>

            {portfolio.socials.length > 0 && (
              <div>
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-slate-600">{contact.socialTitle}</h4>
                <SocialLinks tone="light" />
              </div>
            )}
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="min-w-0">
            <div className="relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-lifted sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, ease: easeOutExpo }}
                    className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                    role="status"
                  >
                    <span className="mb-6 grid size-20 place-items-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/50">
                      <CircleCheck className="size-10 text-emerald-600" aria-hidden />
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900">
                      {usedMailto ? 'Almost there!' : contact.successTitle}
                    </h3>
                    <p className="mt-3 max-w-sm text-pretty text-slate-600">
                      {usedMailto
                        ? `Your email app should have opened with your message ready to send. If it didn't, write to me at ${personal.email}.`
                        : contact.successMessage}
                    </p>
                    <button type="button" onClick={reset} className="btn btn-md btn-outline-light mt-8">
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <h3 className="text-2xl font-bold tracking-tight text-slate-900">{contact.formTitle}</h3>

                    {/* Honeypot (hidden from people and screen readers) */}
                    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-800">
                          Name <span className="text-rose-700" aria-hidden>*</span>
                        </label>
                        <input type="text" autoComplete="name" required placeholder="Jane Doe" {...inputProps('name')} />
                        <ErrorText field="name" message={showError('name')} />
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-800">
                          Email <span className="text-rose-700" aria-hidden>*</span>
                        </label>
                        <input type="email" autoComplete="email" inputMode="email" required placeholder="jane@company.com" {...inputProps('email')} />
                        <ErrorText field="email" message={showError('email')} />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-slate-800">
                        Subject <span className="font-normal text-slate-500">(optional)</span>
                      </label>
                      <input type="text" placeholder="What's this about?" {...inputProps('subject')} />
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-800">
                        Message <span className="text-rose-700" aria-hidden>*</span>
                      </label>
                      <textarea
                        rows={6}
                        required
                        placeholder="Tell me about your project, timeline and budget — or just say hello!"
                        {...inputProps('message')}
                        className={cn(inputProps('message').className, 'resize-y min-h-[9rem]')}
                      />
                      <ErrorText field="message" message={showError('message')} />
                    </div>

                    {status === 'error' && (
                      <div role="alert" className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                        <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
                        <p>
                          Something went wrong sending your message. Please try again, or email me directly at{' '}
                          <a href={`mailto:${personal.email}`} className="font-semibold underline underline-offset-2">
                            {personal.email}
                          </a>
                          .
                        </p>
                      </div>
                    )}

                    <button type="submit" disabled={status === 'submitting'} className="btn btn-lg btn-primary group w-full">
                      {status === 'submitting' ? (
                        <>
                          <LoaderCircle className="size-5 animate-spin" aria-hidden />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send message
                          <Send className="size-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                        </>
                      )}
                    </button>
                    <p className="text-center text-sm text-slate-600">
                      Prefer email?{' '}
                      <a href={`mailto:${personal.email}`} className="font-semibold text-primary-700 underline-offset-4 hover:underline">
                        {personal.email}
                      </a>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
