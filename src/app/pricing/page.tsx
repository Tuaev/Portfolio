import { ArrowDown, ChartNoAxesCombined, Check, Globe, MapPin, MessageSquareText, QrCode, Route, Search, Smartphone, Star } from "lucide-react";
import { Guarantees } from "@/components/Guarantees";
import { HomeQuestions } from "@/components/HomeQuestions";
import { ProjectButton } from "@/components/Review";
import { RoofingResults } from "@/components/RoofingResults";
import styles from "./pricing.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/pricing",
  title: "Website Pricing for Irish Trades | Soslan Tuaev",
  description: "Compare Build, Care and Growth for the Local Enquiry System. See what’s included, when you pay and how I protect your deposit.",
  image: "pricing",
  alt: "The Local Enquiry System. A sample quote request on a roofer’s phone.",
});

const included = [
  [MapPin, "Get found locally", "I research what people search for in your area and optimise your Google Business Profile. I build service and location pages around the jobs you want, with structured data to describe your business."],
  [Globe, "Show customers your work", "I write and design up to ten mobile-friendly pages with your project photos, reviews and clear ways to request a quote, call or use WhatsApp."],
  [Smartphone, "Get the job details on your phone", "A customer describes the job and attaches photos. Your team gets an instant Telegram alert with a way to reply. The customer gets an email confirmation."],
  [ChartNoAxesCombined, "See what brings people in", "I set up Google Search Console and Analytics. You can see search traffic, form submissions and clicks on your phone and WhatsApp links."],
] as const;

const plans = [
  { name: "Build", monthly: 0, pitch: "For owners who want to run the site themselves.",
    features: ["The complete Local Enquiry System", "Site and account ownership", "30 days of launch support", "Performance review after 30 days"] },
  { name: "Care", monthly: 99, pitch: "For owners who want me to keep the site running smoothly.",
    features: ["Everything in Build", "Maintenance and uptime monitoring", "Minor edits to text and photos", "Monthly performance report"] },
  { name: "Growth", monthly: 349, pitch: "For businesses targeting more work in their local area.",
    features: ["Everything in Care", "Google Business Profile updates", "Local SEO and competitor tracking", "Monthly content improvements", "Improvements to the enquiry process"] },
] as const;

const extras = [
  [QrCode, "Google review kit", "A printable QR code, direct review link and a message to send after a job."],
  [Search, "Local competitor report", "A look at three local competitors and where you can stand out."],
  [Route, "90-day growth plan", "A prioritised list of what to improve over the next three months."],
  [MessageSquareText, "Follow-up templates", "WhatsApp and email messages for new enquiries and outstanding quotes."],
  [Star, "30-day review", "A personal walkthrough of your first month’s results and what to do next."],
] as const;

export default function Pricing() {
  return (
    <>
      <section className={`wrap ${styles.intro}`} aria-labelledby="pricing-title">
        <div>
          <div className="eyebrow flex items-center"><span className="flag" aria-hidden="true" /> For Irish trades and service businesses</div>
          <h1 id="pricing-title">The Local<br /><em>Enquiry System</em></h1>
          <p>I build your website and optimise your Google Business Profile so local customers can find you and send quote requests straight to your phone. You own the site and accounts.</p>
          <ProjectButton label="Discuss my business" />
          <a className="archive-link" href="#plans">Compare plans <ArrowDown aria-hidden="true" /></a>
        </div>
        <div className={styles.receipt}>
          <div className="label">Introductory price · First 3 clients</div>
          <h2>€2,500 <span>once-off</span></h2>
          <p>No monthly plan required.</p>
          <dl>
            <div><dt>Deposit to get started</dt><dd>€500</dd></div>
            <div><dt>When you approve the homepage</dt><dd>€1,000</dd></div>
            <div><dt>After testing, before launch</dt><dd>€1,000</dd></div>
          </dl>
          <small className="mt-3">All prices exclude VAT.</small>
          <a href="#guarantees">How your deposit is protected <ArrowDown aria-hidden="true" /></a>
        </div>
      </section>

      <RoofingResults />

      <section className={`wrap ${styles.block}`} aria-labelledby="scope">
        <div className="label">Included in every build</div>
        <h2 id="scope">From a local search to <em>a job enquiry.</em></h2>
        <div className={styles.scope}>
          {included.map(([Icon, name, detail]) => (
            <div key={name}>
              <Icon aria-hidden="true" />
              <div><h3>{name}</h3><p>{detail}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className={`wrap ${styles.block}`} id="plans" aria-labelledby="plans-title">
        <div className="label">Compare plans</div>
        <h2 id="plans-title">Who looks after the site <em>after launch?</em></h2>
        <p>Every option starts with the same €2,500 build. Choose how much ongoing help you want.</p>
        <div className={styles.plans}>
          {plans.map(plan => (
            <article key={plan.name} className={plan.name === "Growth" ? styles.growth : undefined}>
              <h3>{plan.name}</h3>
              <p>{plan.pitch}</p>
              <div className={styles.cost}>€{plan.monthly}<span> / month</span></div>
              <small>€2,500 once-off build</small>
              <ul>
                {plan.features.map(feature => <li key={feature}><Check aria-hidden="true" />{feature}</li>)}
              </ul>
              <ProjectButton plan={plan.name} label={`Discuss ${plan.name}`} />
            </article>
          ))}
        </div>
        <small>All prices exclude VAT. We’ll agree the scope of monthly work before you sign up. Budget separately for domain renewal and any paid services you choose, such as business email.</small>
      </section>

      <section className={`wrap split ${styles.tools}`} aria-labelledby="kit">
        <div>
          <div className="label">Included at no extra cost</div>
          <h2 id="kit">Tools for your <br /><em>first 90 days.</em></h2>
        </div>
        <ul>
          {extras.map(([Icon, name, detail]) => (
            <li key={name}><Icon aria-hidden="true" /><div><h3>{name}</h3><p>{detail}</p></div></li>
          ))}
        </ul>
      </section>

      <section className={`wrap ${styles.block}`} aria-labelledby="launch">
        <div className="label">How it works</div>
        <h2 id="launch">Aiming for launch in <em>14 days.</em></h2>
        <p>I start once I have your photos and account access. The dates depend on how quickly you approve the work.</p>
        <ol className={styles.timeline}>
          <li><b>Day 1</b><h3>Plan the site</h3><p>We spend 45 minutes on the jobs you want and the areas you cover.</p></li>
          <li><b>Days 2–5</b><h3>Review the design</h3><p>You see the homepage, give feedback and decide whether to go ahead.</p></li>
          <li><b>Days 6–12</b><h3>Build the system</h3><p>I write the pages, set up local search and connect your alerts.</p></li>
          <li><b>Days 13–14</b><h3>Test and launch</h3><p>We check the site on your phone and test an enquiry together before launch.</p></li>
        </ol>
        <div id="guarantees"><h2 className="sr-only">Your two guarantees</h2><Guarantees /></div>
      </section>
      <HomeQuestions />
      <section className="closing bg-navy text-center text-white">
        <h2>Ready to discuss <em>your business?</em></h2>
        <p>Tell me what you do and where you work. I’ll reply with what I’d recommend and when I can start.</p>
        <ProjectButton label="Discuss my business" />
        <small>No payment to enquire.</small>
      </section>
    </>
  );
}
