import type { Metadata } from "next";
import Link from "next/link";
import { market } from "@/config/markets";
import { site } from "@/content";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { contacts, legalInfo } from "@/lib/contacts";

export const metadata: Metadata = {
  title: site.seo.privacyTitle,
  description: `How ${site.brand.name} collects, uses and protects the data you send through the inquiry form, under the EU GDPR.`,
  openGraph: { title: site.seo.privacyTitle, type: "article" },
};

const link = "text-ink underline underline-offset-2";

export default function PrivacyPage() {
  return (
    <div className="section pt-28 md:pt-32">
      <article className="container-x max-w-3xl">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <h1 className="h-display mt-6 text-[34px] [hyphens:none] [word-break:normal] [overflow-wrap:normal] sm:text-5xl md:text-6xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted">Last updated: 13 December 2026</p>

        <div className="mt-10 space-y-8 leading-relaxed [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:[hyphens:none] [&_li]:ml-5 [&_li]:list-disc [&_li]:text-muted [&_p]:text-muted [&_p+p]:mt-3">
          <section aria-labelledby="p1">
            <h2 id="p1">1. Who is responsible (data controller)</h2>
            <p>
              The data controller is <strong className="text-ink">{site.brand.name}</strong>. Contact details are listed in section 9 and in our{" "}
              <Link href="/legal" className={link}>Legal Notice</Link>. We process personal data in accordance with {market.legal.privacyLawName}{" "}
              and, for visitors from the United Kingdom, the UK GDPR.
            </p>
          </section>
          <section aria-labelledby="p2">
            <h2 id="p2">2. What data we collect</h2>
            <p>When you send an inquiry through the form on this site:</p>
            <ul>
              <li>your name;</li>
              <li>your work email address;</li>
              <li>your phone or WhatsApp number, if you choose to give it;</li>
              <li>your business niche, if you select one;</li>
              <li>your message about the project, if you write one.</li>
            </ul>
            <p>
              When you browse the site, our hosting provider processes technical data (IP address, browser type, time of request) in server logs to
              deliver the site securely and protect it against abuse.
            </p>
          </section>
          <section aria-labelledby="p3">
            <h2 id="p3">3. Why we process it and on what legal basis</h2>
            <ul>
              <li>
                <strong className="text-ink">Handling your project inquiry</strong> — replying to you, discussing your project and sending a proposal. Legal basis: steps taken at
                your request before entering into a contract (Art. 6(1)(b) GDPR) and your consent (Art. 6(1)(a) GDPR).
              </li>
              <li>
                <strong className="text-ink">Security and spam protection</strong> of the form and the site. Legal basis: our legitimate interest in a secure website (Art. 6(1)(f)
                GDPR).
              </li>
            </ul>
            <p>We do not sell your data and do not use it for advertising. We do not make automated decisions or profile you.</p>
          </section>
          <section aria-labelledby="p4">
            <h2 id="p4">4. Cookies and local storage</h2>
            <p>
              This site does not use advertising or analytics cookies. We only store your cookie choice in your browser’s local storage, which is
              strictly necessary to respect that choice. If we add analytics in the future, it will only run after you click “Accept all” or enable it in
              the cookie settings. You can change your choice at any time via “Cookie settings” in the footer.
            </p>
          </section>
          <section aria-labelledby="p5">
            <h2 id="p5">5. Who receives the data</h2>
            <p>We use carefully selected service providers (processors) bound by data-processing agreements:</p>
            <ul>
              <li>website hosting (Vercel Inc.);</li>
              <li>if enabled, a database for inquiries (Supabase) and a rate-limiting service (Upstash);</li>
              <li>a messaging service that notifies us of new inquiries (Telegram or WhatsApp).</li>
            </ul>
            <p>
              Some of these providers may process data outside the EU/EEA. In that case the transfer is protected by an adequacy decision (such as the
              EU-US Data Privacy Framework) or the European Commission’s Standard Contractual Clauses.
            </p>
          </section>
          <section aria-labelledby="p6">
            <h2 id="p6">6. How long we keep it</h2>
            <p>
              We keep inquiry data for as long as needed to handle your request, and no longer than 24 months after our last contact, unless a contract
              follows. In that case the data is kept for the statutory retention periods for business records. Server logs are deleted after a short
              period, usually within 30 days.
            </p>
          </section>
          <section aria-labelledby="p7">
            <h2 id="p7">7. Your rights</h2>
            <p>Under the GDPR you have the right to:</p>
            <ul>
              <li>access the data we hold about you (Art. 15);</li>
              <li>have inaccurate data corrected (rectification, Art. 16);</li>
              <li>have your data deleted (erasure, Art. 17);</li>
              <li>restrict processing (Art. 18);</li>
              <li>receive your data in a portable format (portability, Art. 20);</li>
              <li>object to processing based on legitimate interest (Art. 21);</li>
              <li>withdraw your consent at any time, without affecting processing carried out before the withdrawal (Art. 7(3)).</li>
            </ul>
            <p>We answer requests within one month. You also have the right to lodge a complaint with a data protection supervisory authority, in particular in the EU country where you live or work.</p>
          </section>
          <section aria-labelledby="p8">
            <h2 id="p8">8. Security</h2>
            <p>
              Data is transmitted over an encrypted connection (HTTPS). Every form is validated on the server, protected against spam, and stored with
              restricted access. Secret keys are never stored in the website code.
            </p>
          </section>
          <section aria-labelledby="p9">
            <h2 id="p9">9. Contact</h2>
            <p>To exercise your rights or ask about your data, contact us:</p>
            <ul className="mt-3">
              <li>
                Email:{" "}
                {contacts.email ? (
                  <a href={contacts.email.url} className={link}>{contacts.email.label}</a>
                ) : (
                  <span className="text-ink">{legalInfo.email}</span>
                )}
              </li>
              {contacts.whatsapp && (
                <li>WhatsApp: <a href={contacts.whatsapp.url} target="_blank" rel="noopener noreferrer" className={link}>{contacts.whatsapp.label}</a></li>
              )}
              {contacts.telegram && (
                <li>Telegram: <a href={contacts.telegram.url} target="_blank" rel="noopener noreferrer" className={link}>{contacts.telegram.label}</a></li>
              )}
              <li>
                The form on this site: <Link href="/#contact" className={link}>send a request</Link> (write “Personal data” in the message).
              </li>
            </ul>
            <p>If this policy changes, the new version will be published on this page with an updated date.</p>
          </section>
        </div>
      </article>
    </div>
  );
}
