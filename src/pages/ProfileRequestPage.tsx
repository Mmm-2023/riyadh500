import { useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { leaderBySlug } from '../content/example'
import { pageMetaForPath } from '../content/seo'
import { insertProfileRequest } from '../lib/writes'

export function ProfileRequestPage() {
  const { slug = '' } = useParams()
  const leader = leaderBySlug(slug)
  const [kind, setKind] = useState<'correct' | 'remove'>('correct')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setState('sending')
    const result = await insertProfileRequest({
      leader_slug: slug,
      request_type: kind,
      details: String(form.get('details') ?? '').trim(),
      contact_email: String(form.get('email') ?? '').trim().toLowerCase(),
    })
    setState(result.ok ? 'sent' : 'error')
  }

  if (!leader) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="font-serif text-5xl">Profile not found.</h1>
        <Link to="/leaderboard" className="btn-pill mt-6 bg-ink text-white">Back to the list</Link>
      </div>
    )
  }

  return (
    <>
      <Seo meta={pageMetaForPath('/leaderboard')} />
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-5 py-10 lg:py-14">
          <p className="text-[15px] leading-5 font-bold tracking-[0.09em] text-g-600 uppercase">Profile request</p>
          <h1 className="mt-2 font-serif text-[44px] leading-[44px] lg:text-[64px] lg:leading-[62px]">Correct or remove my profile</h1>
          <p className="mt-4 text-[17px] leading-[26px] text-n-700">
            This request is for the profile of {leader.name}. Once it is sent, the profile is hidden while the request is under review.
          </p>
          {state === 'sent' ? (
            <div className="mt-6 border-[1.5px] border-ink bg-g-50 p-5" role="status">
              <p className="text-[17px] leading-[26px] font-semibold">Your request is in. The profile is hidden while it is under review.</p>
              <Link to={'/leaders/' + slug} className="mt-3 inline-flex min-h-11 items-center text-[16px] font-semibold underline underline-offset-4">
                Back to the profile
              </Link>
            </div>
          ) : (
            <form className="mt-6 grid gap-6" onSubmit={onSubmit}>
              <fieldset>
                <legend className="mb-2 text-[16px] font-bold">What would you like us to do?</legend>
                <div className="flex gap-2">
                  {(['correct', 'remove'] as const).map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={kind === value}
                      onClick={() => setKind(value)}
                      className={'min-h-11 flex-1 border-[1.5px] px-3 text-[16px] font-semibold ' + (kind === value ? 'border-g-600 bg-g-600 text-white' : 'border-ink')}
                    >
                      {value === 'correct' ? 'Correct my profile' : 'Remove my profile'}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="block">
                <span className="mb-2 block text-[16px] font-bold">Tell us what is wrong, or why it should be removed</span>
                <textarea name="details" required maxLength={1000} className="field min-h-[132px] py-3" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[16px] font-bold">
                  Your email
                  <span className="mt-0.5 block text-[15px] font-normal text-n-600">So we can reply about this request. Never shown publicly.</span>
                </span>
                <input name="email" type="email" required autoComplete="email" className="field" />
              </label>
              <p className="text-[15px] leading-[22px] text-n-600">
                Read how we handle your data in the{' '}
                <Link to="/privacy" className="font-semibold underline underline-offset-4">privacy notice</Link>.
              </p>
              {state === 'error' ? (
                <p role="alert" className="text-[15px]">The request could not be saved. Try again.</p>
              ) : null}
              <button type="submit" disabled={state === 'sending'} className="btn-pill w-full bg-g-600 text-white lg:w-auto lg:px-10">
                {state === 'sending' ? 'Sending' : 'Send request'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
