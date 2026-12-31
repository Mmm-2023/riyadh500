// Newsletter code paths. Live storage and sending stay OFF until Michael decides.
// While NEWSLETTER_LIVE is false, subscribe() never writes to the database and nothing is sent.
// Voters and nominators are never added to the newsletter. Only this form can subscribe someone.

export const NEWSLETTER_LIVE = false

export const NEWSLETTER_CONSENT_VERSION = 'v1-2026-12-31'
export const NEWSLETTER_CONSENT_TEXT = 'Yes, send me the Riyadh 500 weekly by email.'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export type SubscribeResult = { ok: true; message: string } | { ok: false; message: string }

export async function subscribe(input: { email: string; consent: boolean; sourcePage: string }): Promise<SubscribeResult> {
  if (!input.consent) return { ok: false, message: 'Tick the box to agree to the newsletter.' }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.email)) return { ok: false, message: 'Enter a valid email address.' }

  // Consent record that would be stored with a pending double opt-in row.
  const row = {
    email: input.email,
    consent_at: new Date().toISOString(),
    consent_text_version: NEWSLETTER_CONSENT_VERSION,
    source_page: input.sourcePage.slice(0, 200),
    status: 'pending',
  }

  if (!NEWSLETTER_LIVE) {
    return { ok: true, message: 'Newsletter sign-up is not open yet. Nothing was saved or sent.' }
  }

  // Live path, disabled above. Stores a pending row. The confirmation email is sent by a server job, which is not built or scheduled.
  const response = await fetch(url + '/rest/v1/subscribers', {
    method: 'POST',
    headers: {
      apikey: anonKey,
      Authorization: 'Bearer ' + anonKey,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(row),
  })
  if (response.ok) return { ok: true, message: 'Check your email and click the link to confirm your sign-up.' }
  if (response.status === 409) return { ok: true, message: 'Check your email and click the link to confirm your sign-up.' }
  return { ok: false, message: 'The sign-up could not be saved. Try again.' }
}

async function rpc(fn: 'newsletter_confirm' | 'newsletter_unsubscribe', token: string): Promise<boolean> {
  const response = await fetch(url + '/rest/v1/rpc/' + fn, {
    method: 'POST',
    headers: { apikey: anonKey, Authorization: 'Bearer ' + anonKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_token: token }),
  })
  if (!response.ok) return false
  return (await response.json()) === true
}

// Double opt-in confirmation. Disabled while NEWSLETTER_LIVE is false.
export async function confirmSubscription(token: string): Promise<SubscribeResult> {
  if (!NEWSLETTER_LIVE) return { ok: false, message: 'Newsletter sign-up is not open yet. Nothing was changed.' }
  const ok = await rpc('newsletter_confirm', token)
  return ok ? { ok: true, message: 'Your newsletter sign-up is confirmed.' } : { ok: false, message: 'This confirmation link is not valid or was already used.' }
}

// One-click unsubscribe. Deletes the subscriber's data. Disabled while NEWSLETTER_LIVE is false.
export async function unsubscribe(token: string): Promise<SubscribeResult> {
  if (!NEWSLETTER_LIVE) return { ok: false, message: 'Newsletter sign-up is not open yet. Nothing was changed.' }
  const ok = await rpc('newsletter_unsubscribe', token)
  return ok ? { ok: true, message: 'You are unsubscribed and your newsletter data is deleted.' } : { ok: false, message: 'This unsubscribe link is not valid or was already used.' }
}
