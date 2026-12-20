import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CaseStudy } from "@/components/CaseStudy";
import { ProjectButton } from "@/components/Review";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/case-studies/secure-top-roofing",
  title: "Secure Top Roofing Website Case Study | Soslan Tuaev",
  description: "Our family roofing business in Dublin recorded 45 website quote requests in a year, 18 with photos. See how each request reaches our roofer on site.",
  image: "roofing",
  alt: "Secure Top Roofing. A roofer at work and 45 website quote requests in one year.",
});

export default function Roofing() {
  return (
    <article className="project-page">
      <CaseStudy />
      <section className="wrap split article-section">
        <div>
          <div className="label">The workflow</div>
          <h2>When the office is <em>on the roof.</em></h2>
          <a className="archive-link mt-3" href="https://securetoproofing.ie/">
            Visit Secure Top Roofing <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div>
          <p>Our roofer spends most of his day on site. When someone reports a leak, he needs to know where it is and what he’s looking at.</p>
          <p>I designed the form so homeowners can attach up to five photos. In a year, 18 requests came with 34 photos. Our roofer can see the problem before he calls back.</p>
          <p>The alert can also show which of our past projects the homeowner viewed. That gives our roofer a starting point for the conversation.</p>
        </div>
      </section>
      <section className="wrap split article-section">
        <div>
          <div className="label">15 Dec 2025 – 14 Dec 2026</div>
          <h2>How I counted <em>enquiries.</em></h2>
        </div>
        <div>
          <p>I reviewed 95 website alerts and removed tests, spam, duplicates and callbacks without job details. That left an estimated <strong>59 website enquiries</strong>, including 45 quote requests.</p>
          <p>People also call us directly. We didn’t log every call, so the 175–250 total is my estimate for the whole business. It already includes those 59 website enquiries. We haven’t matched enquiries to completed jobs.</p>
          <p>Google Search Console recorded 1,683 clicks from Ireland over the same year. Someone can click more than once or leave without getting in touch.</p>
        </div>
      </section>
      <section className="wrap split article-section">
        <div>
          <div className="label">July – December 2026 · Partial December</div>
          <h2>Our Google <em>Business Profile.</em></h2>
        </div>
        <div>
          <p>For this shorter period, Google recorded <strong>1,782 profile views</strong> across Search and Maps. The 105 interactions included 58 website clicks, 26 direction requests, 19 taps on the call button and two chat clicks.</p>
          <p>Google doesn’t count people who dial our number manually. A tap also doesn’t tell us whether a call connected. I kept these figures separate from our enquiry estimate.</p>
        </div>
      </section>
      <section className="closing bg-navy text-center text-white">
        <h2>Want job details <em>on your phone?</em></h2>
        <p>The Local Enquiry System includes local search setup, a website and phone alerts. I quote separately for automating written quotes.</p>
        <ProjectButton />
        <div>
          <a className="inline-flex min-h-11 items-center gap-2 mt-3 hover:underline" href="/pricing">
            See pricing and plans <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </article>
  );
}
