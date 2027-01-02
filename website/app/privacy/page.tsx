import { PageHead } from "@/components/page-head"
import { pageMeta } from "@/lib/seo"
import { site } from "@/lib/site"

export const metadata = pageMeta("/privacy", "Privacy Policy | Sheetal Mediscience", "Privacy policy of Sheetal Mediscience: what we collect when you send an enquiry, who handles it and how to have it deleted. Contact us with questions.")

const parts: [string, React.ReactNode][] = [
  ["What we collect", "Only what you type into an enquiry form: your name, company, email, phone number and the details of your requirement."],
  ["How we use it", "To answer your enquiry, prepare a quotation and carry out an order if you place one. We do not sell your details."],
  ["Who handles it", "Enquiries reach us by email. Our website host and the email services that carry the message handle it for us. If you contact us on WhatsApp, its own privacy policy applies."],
  ["Map", "The contact page shows a Google map. When you scroll to it, Google receives your IP address and may set its own cookies."],
  ["Cookies and tracking", "We do not use advertising or analytics cookies. Our website host keeps short technical logs, such as IP addresses, to run and protect the site."],
  ["Your choices", <>To see, correct or delete the details we hold about you, write to <a key="mail" className="link" href={`mailto:${site.email}`}>{site.email}</a>.</>],
]

export default function PrivacyPage() {
  return (
    <>
      <PageHead title="Privacy policy" path={[["Privacy policy", "/privacy"]]}>What happens to the details you send us.</PageHead>
      <div className="wrap section space-y-8">{parts.map(([t, d]) => (<section key={t}><h2 className="h3">{t}</h2><p className="mt-2 max-w-[68ch]">{d}</p></section>))}</div>
    </>
  )
}
