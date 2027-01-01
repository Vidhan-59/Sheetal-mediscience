import { PageHead } from "@/components/page-head"
import { pageMeta } from "@/lib/seo"
import { site } from "@/lib/site"

export const metadata = pageMeta("/privacy", "Privacy", "What Sheetal Mediscience does with the details you send through this website.")

export default function PrivacyPage() {
  return (
    <>
      <PageHead title="Privacy">What happens to the details you send us.</PageHead>
      <div className="wrap section max-w-none space-y-9 [&_p]:max-w-[68ch] [&_p]:mt-3">
        <section><h2 className="h3">What we collect</h2><p>Only what you type into an enquiry form: your name, company, email, phone number and the details of your requirement.</p></section>
        <section><h2 className="h3">How we use it</h2><p>To answer your enquiry, prepare a quotation and carry out an order if you place one. We do not sell your details.</p></section>
        <section><h2 className="h3">Who handles it</h2><p>Enquiries reach us by email, so our website host and email provider process them for us. If you contact us on WhatsApp, its own privacy policy applies.</p></section>
        <section><h2 className="h3">Cookies and tracking</h2><p>This website does not use advertising or analytics cookies.</p></section>
        <section><h2 className="h3">Your choices</h2><p>To see, correct or delete the details we hold about you, write to <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.</p></section>
      </div>
    </>
  )
}
