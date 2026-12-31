import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { pageMetaForPath } from '../content/seo'

// The page follows the section order of Legal Counsel's draft notice (31 Dec 2026).
// The draft still has bracketed blanks, so every section shows placeholder text for now.
// The full draft is kept off the public repo until Michael supplies the missing values.

function Placeholder({ children }: { children: string }) {
  return (
    <p className="mt-3 border-l-4 border-g-600 bg-g-50 px-4 py-3 text-[16px] leading-6">
      <b>Placeholder text. </b>
      {children}
    </p>
  )
}

const sections: { title: string; text: string }[] = [
  { title: '1. Who we are', text: 'The name, address and privacy contact of the controller will go here once they are confirmed.' },
  { title: '2. What we collect and why', text: 'What we keep for voter sign-in, nominations, the newsletter, leader profiles and technical data, with the purpose and lawful basis of each, will go here.' },
  { title: '3. Correcting or removing a leader profile', text: 'How to use the Correct or remove my profile link, and the response times, will go here.' },
  { title: '4. Who we share data with', text: 'The list of service providers that process data for the site will go here.' },
  { title: '5. Transfers outside Saudi Arabia', text: 'Where data is stored and the transfer safeguards will go here after legal review.' },
  { title: '6. How long we keep data', text: 'The retention periods for voter accounts, nominations, newsletter data and removed profiles will go here once confirmed.' },
  { title: '7. Your rights', text: 'Your rights under the PDPL, how to use them, and the complaint route will go here.' },
  { title: '8. Unsubscribing', text: 'How one-click unsubscribe works will go here.' },
  { title: '9. Age', text: 'The minimum age for using the site will go here.' },
  { title: '10. Security and data breaches', text: 'How data is protected and how breaches are handled will go here.' },
  { title: '11. Changes to this notice', text: 'How changes to this notice are announced will go here.' },
]

export function PrivacyPage() {
  return (
    <>
      <Seo meta={pageMetaForPath('/privacy')} />
      <div className="mx-auto max-w-3xl px-5 py-12">
        <nav aria-label="Language" className="mb-4 flex gap-4 text-[16px]">
          <span aria-current="page" className="inline-flex min-h-11 items-center font-bold">English</span>
          <Link to="/privacy/ar" hrefLang="ar" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Arabic</Link>
        </nav>
        <p className="text-[15px] leading-5 font-bold tracking-[0.09em] text-g-600 uppercase">Privacy</p>
        <h1 className="mt-2 font-serif text-[48px] leading-[48px] lg:text-[64px] lg:leading-[62px]">Privacy notice</h1>
        <p className="mt-3 text-[15px] leading-5 text-n-600">Last updated: placeholder</p>
        <p className="mt-4 border-[1.5px] border-ink px-4 py-3 text-[16px] leading-6 font-semibold" role="note">
          Placeholder. This notice is not final. Every section below is placeholder text until the privacy notice is approved.
        </p>
        <p className="mt-4 text-[16px] leading-6">
          This notice will explain how Riyadh 500 collects and uses personal data when you use this website. Votes are tied to your sign-in and are never shown with your name. Nominations are not public. Example profiles on this site are not real people.
        </p>
        {sections.map((section) => (
          <section key={section.title} className="mt-8 border-t border-ink pt-4">
            <h2 className="font-serif text-[28px] leading-8">{section.title}</h2>
            <Placeholder>{section.text}</Placeholder>
          </section>
        ))}
        <p className="mt-8 text-[16px]">
          <Link to="/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            Back to the list
          </Link>
        </p>
      </div>
    </>
  )
}

export function TermsPage() {
  return (
    <>
      <Seo meta={pageMetaForPath('/terms')} />
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-serif text-5xl">Terms</h1>
        <p className="mt-4 text-[16px]">
          Riyadh 500 is a public list. Rank is never for sale. The profiles on this version are examples. A nomination is a suggestion, not a place on the list.
        </p>
      </div>
    </>
  )
}
