import { useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PARTNER_LINE } from '../content/example'
import { NEWSLETTER_CONSENT_TEXT, NEWSLETTER_LIVE, subscribe } from '../lib/newsletter'

export function NewsletterForm({
  id = 'newsletter-email',
  tone = 'green',
  bare = false,
}: {
  id?: string
  tone?: 'green' | 'paper'
  bare?: boolean
}) {
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<'idle' | 'done' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const light = bare || tone === 'green'

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!consent) {
      setStatus('error')
      setMessage('Tick the box to agree to the newsletter.')
      return
    }
    const result = await subscribe({
      email: email.trim().toLowerCase(),
      consent,
      sourcePage: location.pathname,
    })
    if (!result.ok) {
      setStatus('error')
      setMessage(result.message)
      return
    }
    setStatus('done')
    setMessage(result.message)
    setEmail('')
    setConsent(false)
  }

  return (
    <form className="grid gap-3" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor={id}>
        Email
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={id}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="name@company.com"
          className={
            bare
              ? 'min-h-[52px] flex-1 border-[1.5px] border-white bg-transparent px-3.5 text-[16px] text-white placeholder:text-white/70'
              : 'min-h-11 flex-1 px-3 text-base text-ink ' + (tone === 'green' ? 'border border-white/40 bg-white' : 'border border-ink bg-white')
          }
        />
        <button type="submit" className={'btn-pill w-full sm:w-auto ' + (light ? 'bg-white text-ink' : 'bg-g-600 text-white')}>
          Subscribe
        </button>
      </div>
      <label className={'flex min-h-11 items-start gap-3 text-[15px] leading-[22px] ' + (light ? 'text-white/90' : 'text-ink')} htmlFor={id + '-consent'}>
        <input
          id={id + '-consent'}
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-0.5 h-6 w-6 shrink-0 accent-[#006C35]"
        />
        <span>{NEWSLETTER_CONSENT_TEXT}</span>
      </label>
      <p className={'text-[15px] leading-[22px] ' + (light ? 'text-white/85' : 'text-muted')}>
        {bare ? 'Presented by [Example Partner]. Unsubscribe any time.' : PARTNER_LINE}
      </p>
      <p className={'text-[15px] leading-[22px] ' + (light ? 'text-white/85' : 'text-muted')}>
        Read how we handle your email in the{' '}
        <Link to="/privacy" className="font-semibold underline underline-offset-4">privacy notice</Link>.
      </p>
      {!NEWSLETTER_LIVE ? (
        <p className={'text-[15px] leading-[22px] ' + (light ? 'text-white/85' : 'text-muted')}>
          Newsletter sign-up is not open yet. Nothing is saved or sent.
        </p>
      ) : null}
      {status !== 'idle' ? (
        <p className="text-[15px]" role="status">
          {message}
        </p>
      ) : null}
    </form>
  )
}
