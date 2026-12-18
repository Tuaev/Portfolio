import Image from "next/image";
import { ArrowUp, Plus } from "lucide-react";
import { CaseStudy } from "@/components/CaseStudy";
import { ReviewButton, ReviewDialog } from "@/components/Review";
import { reviewEmail } from "@/lib/review";

export const metadata = { alternates: { canonical: "/" } };

const services = [
  {
    name: "Websites that bring in enquiries",
    description: "I build pages around the jobs you want and the areas you cover. Visitors can see your work, call or ask for a quote.",
  },
  {
    name: "Enquiries sent to your team",
    description: "I connect your forms to the tools your team uses. Each alert includes the job details and a quick way to reply.",
  },
  {
    name: "Quotes and paperwork",
    description: "I turn your existing quote or scope of work template into a draft your team can fill from job notes. You approve the price and wording.",
  },
];

function Header() {
  return (
    <header className="wrap site-header flex items-center justify-between gap-[3.6cqw]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-white">Skip to content</a>
      <a className="brand mr-auto flex items-center gap-[0.45em]" href="#top">
        <svg viewBox="0 0 42 36" width="38" height="32" fill="currentColor" aria-hidden="true">
          <path d="M12 1H42L38 9H8zM6 13H23L19 21H2zM4 25H17L13 33H0zM27 13H36L26 33H17z"/>
        </svg>
        Soslan Tuaev
      </a>
      <nav className="hidden items-center gap-[3.2cqw] sm:flex" aria-label="Main">
        <a href="#case-study">Case study</a>
        <a href="#services">Services</a>
        <a href="#about">About</a>
      </nav>
      <ReviewButton compact />
    </header>
  );
}

function Services() {
  return (
    <section className="wrap split services" id="services" aria-labelledby="services-title">
      <div>
        <div className="label">Services</div>
        <h2 id="services-title">What I can build<br />for your business</h2>
      </div>
      <div>
        {services.map(({ name, description }, index) => (
          <details key={name} open={index === 0} className="group border-b border-line last:border-0">
            <summary className="flex cursor-pointer items-center justify-between gap-3">
              {name}
              <Plus className="shrink-0 transition-transform group-open:rotate-45 group-open:text-blue" aria-hidden="true" />
            </summary>
            <p>{description}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="wrap split about" id="about" aria-labelledby="about-title">
      <div>
        <div className="label">About me</div>
        <h2 id="about-title">I’m Soslan Tuaev.</h2>
        <p>I’m a software engineer and business owner based in Dublin.</p>
        <p>
          I currently develop AI assistants and software development tools for a US-based insurance technology company.
        </p>
        <p>
          I’m also a director of <a className="inline-link" href="https://securetoproofing.ie/">Secure Top Roofing</a>,
          our family-run roofing business. I’m responsible for generating enquiries, improving our online presence and finding better ways to run the business.
        </p>
        <p>
          That combination gives me a practical understanding of what technology can do for a business, and what actually makes a difference to its bottom line.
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
    <div className="site" id="top">
      <Header />
      <main id="main">
        <section className="hero text-center">
          <div className="eyebrow flex items-center justify-center">
            <span className="flag" aria-hidden="true" /> For trades and service businesses in Ireland
          </div>
          <h1>More enquiries.<br />Less <em>paperwork.</em></h1>
          <p>
            I build websites that bring in local enquiries and tools that turn job notes into quotes.
            I use both at my family’s roofing company in Dublin.
          </p>
          <ReviewButton />
          <small>A 5-minute video with 3 fixes you can make. No sales call.</small>
        </section>
        <CaseStudy />
        <Services />
        <About />
        <section className="closing bg-navy text-center text-white">
          <h2>What would I change on <em>your site?</em></h2>
          <p>Send me your website. I’ll record a five-minute video with three changes I’d make and show you where to start.</p>
          <ReviewButton />
          <small>Use the ideas yourself or ask me to put them in place.</small>
        </section>
      </main>
      <footer className="wrap flex flex-wrap items-center justify-between gap-x-4">
        <strong>© Soslan Tuaev</strong>
        <a href={`mailto:${reviewEmail}`} className="inline-link">{reviewEmail}</a>
        <a href="#top" className="inline-flex items-center gap-2">Back to top <ArrowUp aria-hidden="true" /></a>
      </footer>
      <ReviewDialog />
    </div>
  );
}
