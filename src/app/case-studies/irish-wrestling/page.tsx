import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ReviewButton } from "@/components/Review";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/case-studies/irish-wrestling",
  title: "Wrestling Ireland Website Redesign | Soslan Tuaev",
  description: "See how I redesigned the Irish Amateur Wrestling Association website to help newcomers find a club and members check fixtures and results.",
  image: "wrestling",
  alt: "The redesigned Irish Amateur Wrestling Association homepage on a phone.",
});

export default function Wrestling() {
  return (
    <article className="project-page">
      <header className="wrap project-intro">
        <div className="label">Website redesign · Irish Amateur Wrestling Association</div>
        <h1>Wrestling <em>Ireland.</em></h1>
        <p>A first-time wrestler wants to find a club. A coach needs course information. A competitor wants results. I redesigned the site around those different needs.</p>
        <a className="archive-link" href="https://www.irishwrestling.ie/">Visit Wrestling Ireland <ArrowUpRight aria-hidden="true" /></a>
      </header>
      <div className="wrap device-pair">
        <Image src="/images/iawa-desktop.jpg" alt="Wrestling Ireland homepage on desktop" width={1440} height={900} loading="eager" />
        <Image src="/images/iawa-mobile.jpg" alt="Wrestling Ireland homepage on a phone" width={780} height={1688} loading="eager" />
      </div>
      <section className="wrap split article-section">
        <h2>A way in for <em>new members.</em></h2>
        <div>
          <p>Someone trying wrestling for the first time can explore the disciplines and find an affiliated club. When they’re ready to join, the membership links take them to the association’s registration platform.</p>
          <p>Clubs can find affiliation and insurance information. Coaches have their own section for training, safeguarding and vetting forms.</p>
        </div>
      </section>
      <Image className="project-detail" src="/images/iawa-detail.jpg" alt="The redesigned women’s wrestling section" width={1440} height={900} />
      <section className="wrap split article-section">
        <h2>From the stands to <em>the mat.</em></h2>
        <div>
          <p>I used competition photography to put the athletes at the centre of the site. The same navigation takes visitors from the women’s wrestling section to clubs, upcoming events and competition results.</p>
          <a href="https://www.irishwrestling.ie/womens-wrestling" className="archive-link mt-2">Explore women’s wrestling <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>
      <section className="closing bg-navy text-center text-white">
        <h2>Can people find <em>what they need?</em></h2>
        <p>I’ll email you a 5-minute video showing three changes you can make to your website. No sales call or obligation.</p>
        <ReviewButton />
      </section>
    </article>
  );
}
