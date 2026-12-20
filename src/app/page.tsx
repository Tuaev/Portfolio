import Image from "next/image";
import { ArrowRight, Plus } from "lucide-react";
import { RoofingResults } from "@/components/RoofingResults";
import { Guarantees } from "@/components/Guarantees";
import { QuoteDemo } from "@/components/QuoteDemo";
import { HomeQuestions } from "@/components/HomeQuestions";
import { ProjectButton, ReviewButton } from "@/components/Review";
import { homeSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "Web Design for Irish Trades & Service Businesses | Soslan Tuaev",
  description: "I’m a Dublin software engineer building websites for Irish trades and service businesses. Get job details and photos straight to your phone.",
  image: "home",
  alt: "Quote requests, straight to your phone. A sample roof repair alert from Dublin 15.",
});

const packageDetails = [
  {
    name: "A custom website, written for you",
    description: "I design and write up to ten pages around the jobs you want and the areas you cover. I use your photos and customer reviews to show the quality of your work.",
  },
  {
    name: "Local search and tracking",
    description: "I research local searches and three competitors, then optimise your pages and Google Business Profile. I set up Google Search Console and Analytics so you can see how people find you and request quotes.",
  },
  {
    name: "Quote requests straight to your phone",
    description: "I tailor the form to your trade. Customers can describe the job and attach photos. Your team gets a phone alert with a way to reply, and the customer gets an email confirmation.",
  },
  {
    name: "Launch and 30 days of support",
    description: "We test the site and enquiry process together. You get 30 days of support and a performance review after 30 days.",
  },
  {
    name: "How timing and payments work",
    description: "We start with a 45-minute call. I aim to launch within 14 days of receiving your photos and account access, subject to your approvals. You pay €500 upfront, €1,000 on homepage approval and €1,000 after testing, before launch.",
  },
  {
    name: "What happens after launch?",
    description: "Run the site yourself, choose Care at €99 a month or add ongoing local search work with Growth at €349 a month. I quote separately for custom automation such as drafting quotes from job notes.",
  },
];

function WebsiteOffer() {
  return (
    <section className="wrap split services" id="services" aria-labelledby="services-title">
      <div className="offer">
        <div className="label">Introductory offer</div>
        <h2 id="services-title">The Local<br /><em>Enquiry System</em></h2>
        <p className="price"><strong>€2,500</strong> once-off</p>
        <p>For my first three clients. You own the site and accounts. Monthly support is optional.</p>
        <small className="mt-2">All prices exclude VAT.</small>
        <ProjectButton />
        <div><a className="archive-link mt-2" href="/pricing#plans">Compare plans <ArrowRight aria-hidden="true" /></a></div>
      </div>
      <div>
        {packageDetails.map(({ name, description }, index) => (
          <details key={name} open={index === 0} className="group border-b border-line last:border-0">
            <summary className="flex cursor-pointer items-center justify-between gap-3">
              {name}
              <Plus className="shrink-0 transition-transform group-open:rotate-45 group-open:text-blue" aria-hidden="true" />
            </summary>
            <p>{description}</p>
          </details>
        ))}
      </div>
      <Guarantees />
    </section>
  );
}

function WrestlingProject() {
  return (
    <section className="wrap split wrestling" id="wrestling" aria-labelledby="wrestling-title">
      <div>
        <div className="label">Case study</div>
        <h2 id="wrestling-title">Irish Amateur Wrestling Association</h2>
        <p>
          I redesigned Wrestling Ireland’s website so newcomers can find a club and existing members can
          check fixtures, look up results and find coaching resources.
        </p>
        <a href="/case-studies/irish-wrestling" className="archive-link">
          Explore the redesign <ArrowRight aria-hidden="true" />
        </a>
      </div>
      <a href="/case-studies/irish-wrestling" className="archive-preview" aria-label="Irish wrestling case study">
        <Image
          src="/images/iawa-desktop.jpg"
          alt="Wrestling Ireland’s new homepage"
          width={1440}
          height={900}
        />
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="wrap split about" id="about" aria-labelledby="about-title">
      <div>
        <div className="label">About me</div>
        <h2 id="about-title">I’m Soslan Tuaev.</h2>
        <p>
          I’m a software engineer based in Dublin and a director of <a className="inline-link" href="https://securetoproofing.ie/">Secure Top Roofing</a>,
          our family roofing business.
        </p>
        <p>
          I look after the growth of the business, from getting found on Google to how we handle new enquiries.
        </p>
        <p>
          When I built our website, I wanted our roofer to be able to see what a customer needed, where the job was
          and any photos they’d sent, all on his phone while he was out on site.
        </p>
        <p>That’s the same thinking I bring to the websites I build for other Irish businesses.</p>
        <p>I also develop AI assistants and developer tools for a US insurance technology company.</p>
        <p>
          When you work with me, you deal with me directly. I write the copy, design the website and build it myself.
        </p>
        <svg className="signature" width="93" height="45" viewBox="0 0 133 63" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.35" aria-hidden="true">
          <path d="M45 15C72 -3 56 1 36 11C13 23 10 29 32 29C79 28 34 48 10 51C-3 52 3 48 15 44M49 32C42 32 36 48 47 40C57 32 49 30 49 34C50 40 61 31 64 30C54 33 65 36 59 40C54 44 53 41 59 39C73 34 96 4 88 8C79 13 61 48 71 40L80 32C74 38 76 46 86 31C81 43 90 37 97 30L91 40C111 20 90 47 112 32L128 24M34 59Q60 47 117 44" />
        </svg>
      </div>
      <figure>
        <Image src="/images/roofers-dublin.webp" alt="Roofing work in progress in Dublin" width={750} height={487} className="w-full object-cover" />
        <figcaption className="mt-[0.85em] flex justify-between text-muted">
          Secure Top Roofing <span>Dublin, Ireland</span>
        </figcaption>
      </figure>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema).replace(/</g, "\\u003c") }} />
      <section className="wrap home-intro" aria-label="Websites for trades">
        <div className="pitch">
          <div className="eyebrow flex items-center">
            <span className="flag" aria-hidden="true" /> For Irish trades and service businesses
          </div>
          <h1>Quote requests,<br />straight to<br /><em>your phone.</em></h1>
          <p>
            I build websites that send you job details and photos while you’re out on site.
            It’s how we handle enquiries at my family’s roofing business in Dublin.
          </p>
          <a className="primary" href="/pricing">See the €2,500 offer <ArrowRight aria-hidden="true" /></a>
          <div className="review-option">
            <ReviewButton inline />
            <small>Three changes you can make yourself. No sales call.</small>
          </div>
        </div>
        <QuoteDemo />
      </section>
      <RoofingResults />
      <WebsiteOffer />
      <WrestlingProject />
      <About />
      <HomeQuestions />
      <section className="closing bg-navy text-center text-white">
        <h2>What jobs do you want <em>more of?</em></h2>
        <p>Tell me what you do and where you work. I’ll reply with what I’d include in your website and when I can start.</p>
        <ProjectButton />
        <small>No payment to enquire.</small>
      </section>
    </>
  );
}
