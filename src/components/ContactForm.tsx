'use client' // needs state for validation and the submit lifecycle

import { useState } from 'react'
import Link from 'next/link'
import { localePath, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

type Status = 'idle' | 'sending' | 'success' | 'error' | 'network-error'
type Errors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>

const WEB3FORMS_URL = 'https://api.web3forms.com/submit'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const field =
  'mt-1.5 block w-full min-h-11 rounded-lg border border-line bg-surface px-3.5 py-2.5 text-base text-fg placeholder:text-muted aria-[invalid=true]:border-red-600 disabled:cursor-not-allowed'

/**
 * Contact form posting straight from the browser to Web3Forms (static site,
 * no backend). The access key is public by design (it only allows sending to
 * the studio's inbox configured on Web3Forms), so it is safe in the client
 * bundle. If `accessKey` is not configured yet, the form stays disabled and
 * displays a clear notice instead of failing.
 */
export default function ContactForm({
  locale,
  dict,
  accessKey,
  idPrefix = 'contact',
}: {
  locale: Locale
  dict: Dictionary['contact']
  accessKey?: string
  idPrefix?: string
}) {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const isActive = Boolean(accessKey && accessKey.trim().length > 0)

  const id = (name: string) => `${idPrefix}-${name}`

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!isActive || !accessKey) return

    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const consent = data.get('consent') === 'on'

    // Client-side validation (noValidate on the form so messages are localized
    // and announced by us instead of the browser's own bubbles).
    const next: Errors = {}
    if (!name) next.name = dict.errName
    if (!EMAIL_RE.test(email)) next.email = dict.errEmail
    if (!message) next.message = dict.errMessage
    if (!consent) next.consent = dict.errConsent
    setErrors(next)
    if (Object.keys(next).length > 0) {
      setStatus('idle')
      // Move focus to the first invalid field so keyboard/screen-reader users land on it.
      const first = (['name', 'email', 'message', 'consent'] as const).find((k) => next[k])
      const el = first ? form.elements.namedItem(first) : null
      if (el instanceof HTMLElement) el.focus()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: dict.subject,
          from_name: name,
          name,
          email,
          message,
          // Honeypot: real users never tick this hidden box; bots usually do
          // and Web3Forms then discards the submission.
          botcheck: data.get('botcheck') === 'on',
        }),
      })
      const json = (await res.json().catch(() => null)) as { success?: boolean } | null
      if (res.ok && json?.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('network-error') // fetch itself failed: offline, blocked, DNS...
    }
  }

  return (
    <div className="space-y-5">
      {!isActive && (
        <p role="status" className="rounded-xl border border-line bg-bg px-4 py-3.5 text-sm text-muted">
          {dict.missingKey}
        </p>
      )}

      <form onSubmit={onSubmit} noValidate>
        <fieldset disabled={!isActive} className={`space-y-5 ${!isActive ? 'opacity-60' : ''}`}>
          <div>
            <label htmlFor={id('name')} className="text-sm font-medium">
              {dict.name}
            </label>
            <input
              id={id('name')}
              name="name"
              type="text"
              autoComplete="name"
              required
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? id('name-error') : undefined}
              className={field}
            />
            {errors.name && (
              <p id={id('name-error')} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={id('email')} className="text-sm font-medium">
              {dict.email}
            </label>
            <input
              id={id('email')}
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? id('email-error') : undefined}
              className={field}
            />
            {errors.email && (
              <p id={id('email-error')} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={id('message')} className="text-sm font-medium">
              {dict.message}
            </label>
            <textarea
              id={id('message')}
              name="message"
              rows={5}
              required
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? id('message-error') : undefined}
              className={field}
            />
            {errors.message && (
              <p id={id('message-error')} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
                {errors.message}
              </p>
            )}
          </div>

          {/* Honeypot (Web3Forms "botcheck"): hidden from people and screen readers. */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div>
            <div className="flex items-start gap-3">
              <input
                id={id('consent')}
                name="consent"
                type="checkbox"
                required
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? id('consent-error') : undefined}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
              />
              <label htmlFor={id('consent')} className="text-sm text-muted">
                {dict.consentBefore}
                <Link href={localePath(locale, '/privacy')} className="text-accent underline underline-offset-4 hover:text-accent-hover">
                  {dict.consentLink}
                </Link>
                {dict.consentAfter}
              </label>
            </div>
            {errors.consent && (
              <p id={id('consent-error')} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
                {errors.consent}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isActive || status === 'sending'}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-accent-on transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {status === 'sending' ? dict.sending : dict.submit}
          </button>

          {/* Always in the DOM so screen readers announce changes politely. */}
          {isActive && (
            <div aria-live="polite" role="status" className="min-h-6 text-sm">
              {status === 'sending' && <p className="text-muted">{dict.sending}</p>}
              {status === 'success' && <p className="font-medium">{dict.success}</p>}
              {status === 'error' && <p className="font-medium text-red-700 dark:text-red-400">{dict.error}</p>}
              {status === 'network-error' && (
                <p className="font-medium text-red-700 dark:text-red-400">{dict.networkError}</p>
              )}
            </div>
          )}
        </fieldset>
      </form>
    </div>
  )
}
