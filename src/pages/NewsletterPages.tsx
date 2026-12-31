import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { pageMetaForPath } from '../content/seo'
import { confirmSubscription, unsubscribe } from '../lib/newsletter'

function TokenPage({ mode }: { mode: 'confirm' | 'unsubscribe' }) {
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const [message, setMessage] = useState('Checking your link.')

  useEffect(() => {
    let active = true
    const run = mode === 'confirm' ? confirmSubscription(token) : unsubscribe(token)
    void run.then((result) => {
      if (active) setMessage(result.message)
    })
    return () => {
      active = false
    }
  }, [mode, token])

  return (
    <>
      <Seo meta={pageMetaForPath('/privacy')} />
      <div className="mx-auto max-w-3xl px-5 py-12">
        <p className="text-[15px] leading-5 font-bold tracking-[0.09em] text-g-600 uppercase">Newsletter</p>
        <h1 className="mt-2 font-serif text-[44px] leading-[44px] lg:text-[64px] lg:leading-[62px]">
          {mode === 'confirm' ? 'Confirm your sign-up' : 'Unsubscribe'}
        </h1>
        <p className="mt-4 text-[17px] leading-[26px]" role="status">{message}</p>
        <Link to="/" className="mt-6 inline-flex min-h-11 items-center text-[16px] font-semibold underline underline-offset-4">Back to the list</Link>
      </div>
    </>
  )
}

export function NewsletterConfirmPage() {
  return <TokenPage mode="confirm" />
}

export function NewsletterUnsubscribePage() {
  return <TokenPage mode="unsubscribe" />
}
