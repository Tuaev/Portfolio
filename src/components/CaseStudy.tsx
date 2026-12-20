"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./CaseStudy.module.css";

const stages = [
  {
    label: "Search",
    title: "Getting found in Dublin",
    text: "I wrote pages about the jobs we do and the areas we cover. I also updated our Google Business Profile so customers could find us on Maps and call directly.",
    next: "From search to enquiry",
    example: (
      <>
        <div className={styles.dataTitle}>
          Google clicks from Ireland <b>1,683</b>
        </div>
        <div>
          <div className={styles.devices} aria-hidden="true">
            <i /><i /><i />
          </div>
          <div className={styles.legend}>
            <span>Mobile <b>1,244</b></span>
            <span>Desktop <b>394</b></span>
            <span>Tablet <b>45</b></span>
          </div>
        </div>
        <small>Google Search Console · 15 Dec 2025 – 14 Dec 2026</small>
      </>
    ),
  },
  {
    label: "Enquiry",
    title: "From a search to a job description",
    text: "One homeowner found our guide to roofing scams on Google and requested a quote. Another landed on our Dublin 15 service page and asked for a callback.",
    next: "See the phone alert",
    example: (
      <>
        <div className={styles.dataTitle}>
          Website enquiries <b>59</b>
        </div>
        <dl className={styles.breakdown}>
          <div><dt>Quote requests</dt><dd>45</dd></div>
          <div><dt>Contact forms</dt><dd>10</dd></div>
          <div><dt>Callbacks with job details</dt><dd>2</dd></div>
          <div><dt>Inspection requests</dt><dd>2</dd></div>
        </dl>
        <small>Estimate from screened website alerts · 15 Dec 2025 – 14 Dec 2026</small>
      </>
    ),
  },
  {
    label: "Alert",
    title: "Straight to the roofer",
    text: "Our roofer gets the job details and photos on Telegram. He can call or open WhatsApp from the alert. In one year, 18 of 45 quote requests included photos.",
    next: "After the inspection",
    example: (
      <>
        <div className={styles.notification}>
          <span className={styles.plane}>
            <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
              <path fill="currentColor" d="M3 15 28 5Q30 4 29 8L25 26Q24 28 21 26L14 21Q13 20 15 18L25 9 10 18 3 16Q2 16 3 15Z" />
            </svg>
          </span>
          <div>
            <strong>New quote request</strong>
            <div>Roof leak · Dublin 15</div>
            <small>Water coming in near the chimney. Photo attached.</small>
          </div>
        </div>
        <small>Example Telegram alert · Fictional enquiry</small>
      </>
    ),
  },
  {
    label: "Quote",
    title: "From job notes to a quote",
    text: "After the inspection, our roofer sends me the scope and price. An AI assistant fills in our headed template. I check the draft before sending it.",
    next: "Back to Google Search",
    example: (
      <>
        <div className={styles.document}>
          <strong>Secure Top Roofing</strong>
          <small>Draft quote</small>
          <div>
            <b>Scope of work</b>
            Repair the lead flashing around the chimney. Check the surrounding slates.
          </div>
        </div>
        <small>Example draft · Price set by the roofer</small>
      </>
    ),
  },
];

export function CaseStudy() {
  const [active, setActive] = useState(0);

  function select(index: number) {
    setActive(index);
    document.getElementById(`roofing-tab-${index}`)?.focus({ preventScroll: true });
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    const count = stages.length;
    const keys: Record<string, number> = {
      ArrowLeft: (active + count - 1) % count,
      ArrowRight: (active + 1) % count,
      Home: 0,
      End: count - 1,
    };
    const index = keys[event.key];
    if (index === undefined) return;
    event.preventDefault();
    select(index);
  }

  return (
    <section id="case-study" className="wrap" aria-label="Secure Top Roofing case study">
      <div className={styles.cover}>
        <Image
          src="/images/roofing.webp"
          width={1200}
          height={655}
          alt="A roofer fitting slates on a pitched roof"
        />
        <div className={styles.caption}>
          <div className={styles.kicker}>Featured case study</div>
          <h1>Secure Top Roofing</h1>
          <p>We spent €0 on ads. Here’s how I helped Dublin homeowners find our family business and request a quote.</p>
        </div>
        <a
          className={styles.tour}
          href="#roofing-results"
          aria-label="Explore the Secure Top Roofing case study"
        >
          <ArrowDown aria-hidden="true" />
        </a>
      </div>
      <div id="roofing-results" className={styles.results}>
        <dl>
          <div><dt>Estimated business enquiries</dt><dd>175–250</dd></div>
          <div><dt>Website quote requests</dt><dd>45</dd></div>
          <div><dt>Paid advertising spend</dt><dd>€0</dd></div>
        </dl>
        <small>
          15 Dec 2025 – 14 Dec 2026 · As a director, I estimate we received 175–250 enquiries
          across direct phone calls and online channels. That includes the 45 website quote requests.
          Secure Top Roofing reported €0 in paid advertising.
        </small>
      </div>
      <div
        id="roofing-process"
        className={styles.tabs}
        role="tablist"
        aria-label="Stages of a roofing enquiry"
        onKeyDown={handleKeys}
      >
        {stages.map((stage, index) => (
          <button
            key={stage.label}
            type="button"
            id={`roofing-tab-${index}`}
            role="tab"
            aria-selected={active === index}
            aria-controls={`roofing-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
          >
            <span aria-hidden="true">0{index + 1}</span>
            {stage.label}
          </button>
        ))}
      </div>
      <div className={styles.panels}>
        {stages.map((stage, index) => (
          <div
            className={styles.chapter}
            key={stage.label}
            role="tabpanel"
            id={`roofing-panel-${index}`}
            aria-labelledby={`roofing-tab-${index}`}
            aria-hidden={active !== index}
            inert={active !== index}
          >
            <div className={styles.story}>
              <h2>{stage.title}</h2>
              <p>{stage.text}</p>
              <button type="button" onClick={() => select((index + 1) % stages.length)}>
                {stage.next}
                {index === stages.length - 1 ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
              </button>
            </div>
            <div className={styles.evidence}>{stage.example}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
