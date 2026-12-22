import { reviewEmail } from "@/lib/review";
import { analyticsEnabled } from "@/lib/analytics";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy and Cookies | Soslan Tuaev",
  description: "How ST Installation Limited handles Tuaev.com enquiries, how long messages are kept and how to change your cookie settings.",
  image: "privacy",
  alt: "Soslan Tuaev. Privacy and cookies. How I handle your information.",
});

export default function Privacy() {
  return (
    <article className="wrap privacy">
      <div className="label">Privacy and cookies</div>
      <h1>How I use <em>your data.</em></h1>
      <p>I’m Soslan Tuaev, based in Dublin. I run Tuaev.com through ST Installation Limited. The company is the data controller. It decides how and why this site uses your personal data.</p>
      <p>You can reach me at <a className="inline-link" href={`mailto:${reviewEmail}`}>{reviewEmail}</a> about anything on this page.</p>

      <h2>When you get in touch</h2>
      <p>I need your email address to reply. For a free review, I also need your public website address. For the Local Enquiry System, tell me what you do and where you work. For other projects, describe what you’d like to build. Your current website is optional for both types of project. If you choose a plan, I receive that choice too.</p>
      <p>Please leave out passwords and private customer details. I don’t add you to a mailing list.</p>
      <p>When you ask for a proposal for yourself, I use the details needed to take steps towards a contract at your request. For free reviews, general questions and enquiries on behalf of a company, I rely on ST Installation Limited’s legitimate interest in responding to requests and following up on the conversation.</p>

      <h2>Where your messages go</h2>
      <p>The forms send your details to my private Telegram chat through a bot. Telegram stores these messages in its cloud. This site keeps no separate enquiry database.</p>
      <p>If you prefer email, you can contact me directly. The email option in the form prepares a draft in your email app. You decide whether to send it. Fastmail handles incoming email for Tuaev.com.</p>
      <p>If you don’t become a client, I delete your enquiry and related messages from Telegram and email six months after our last contact. This includes free review requests and proposals that don’t go ahead.</p>
      <p>If you become a client, I keep the correspondence needed to deliver and support your project. I keep records needed for accounting or legal obligations for as long as those obligations apply.</p>

      <h2>Keeping the site running</h2>
      <p>Cloudflare hosts the site and processes technical details such as your IP address and the page you request. I use this service for ST Installation Limited’s legitimate interest in keeping the site available and preventing spam. The site limits repeated form submissions.</p>
      <p>The phone demo uses fictional jobs. It doesn’t contact a customer or send a quote.</p>

      {analyticsEnabled && <>
        <h2 id="cookies">Analytics and optional cookies</h2>
        <p>I use Google Analytics to see which pages people visit, how they use the demo, which plans they select and how often they click email links or send enquiries. I don’t send your form answers to Google Analytics.</p>
        <p>Google receives browser and device information and details of those visits and interactions even if you dismiss the notice or decline cookies. I use these measurements to improve this site.</p>
        <p>Google stores and reads analytics cookies only if you accept them in Cookie settings. The <code>_ga</code> cookie distinguishes browsers. The <code>_ga_*</code> cookie groups activity into visits. I set both to last up to 180 days.</p>
        <p>Your browser remembers your cookie choice or dismissal for 180 days in local storage under <code>tuaev.analytics.v1</code>. This lets me respect your choice on return visits. I set Google Analytics to keep individual user and event data for 14 months. Summary reports can cover longer periods.</p>
        <p>To withdraw consent for cookies, open <strong>Cookie settings</strong> in the footer and choose <strong>Decline</strong>. This removes the site’s analytics cookies. Google Analytics continues to receive measurements without cookies. It doesn’t affect processing that took place before you withdrew consent.</p>
      </>}

      <h2>Processing outside Europe</h2>
      <p>These providers may process information outside the European Economic Area to host the site, deliver messages or provide analytics. The safeguards depend on the provider and destination. They can include an EU decision recognising adequate protection or standard contractual clauses approved by the European Commission.</p>
      <p>Read the transfer terms for <a className="inline-link" href="https://www.cloudflare.com/cloudflare-customer-dpa/">Cloudflare</a>, <a className="inline-link" href="https://www.fastmail.com/policies/dpa/">Fastmail</a>, <a className="inline-link" href="https://telegram.org/privacy">Telegram</a> and <a className="inline-link" href="https://business.safety.google/adsprocessorterms/">Google</a>. You can also email me for a copy of the safeguards that apply to your data.</p>

      <h2>Your rights</h2>
      <p>You can ask for a copy of your information, correct it or request deletion. You can object to processing based on legitimate interests. Depending on the circumstances, you can also ask me to limit how I use your information or provide a portable copy.</p>
      <p>Contact <a className="inline-link" href={`mailto:${reviewEmail}`}>{reviewEmail}</a> to exercise your rights. You can also lodge a complaint with Ireland’s <a className="inline-link" href="https://www.dataprotection.ie/en/individuals/exercising-your-rights/raising-concern-commission">Data Protection Commission</a>.</p>
    </article>
  );
}
