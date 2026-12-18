"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./CaseStudy.module.css";

const stages = [
  {
    label: "Google search",
    title: "Getting found in Dublin",
    text: "Our site explains the repairs we do, what they cost and where we work. Homeowners can see local projects before they ask for a quote.",
    next: "What happens next",
    example: (
      <>
        <div className={styles.dataTitle}>
          Google Search clicks <b>+20.5%</b>
        </div>
        <div className={styles.bars}>
          <div>
            <span>15 Oct – 11 Nov</span>
            <div aria-hidden="true"><i style={{ width: "83%" }} /></div>
            <b>83</b>
          </div>
          <div>
            <span>12 Nov – 9 Dec</span>
            <div aria-hidden="true"><i /></div>
            <b>100</b>
          </div>
        </div>
        <small>Google Search Console · 28-day periods in 2026</small>
      </>
    ),
  },
  {
    label: "Instant alert",
    title: "Straight to the roofer",
    text: "Our quote and contact forms send job details to our roofer on Telegram. He can call or use WhatsApp when he’s free. He usually replies within 30 minutes.",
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
    label: "Written quote",
    title: "From job notes to a quote",
    text: "After the inspection, our roofer sends me the scope and price. An AI assistant fills in our headed template. I check the draft before sending it.",
    next: "Back to the results",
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
          <h2>Secure Top Roofing</h2>
          <p>How we get enquiries without Google Ads and send them straight to our roofer’s phone.</p>
        </div>
        <a
          className={styles.tour}
          href="#roofing-process"
          aria-label="Explore the Secure Top Roofing case study"
        >
          <ArrowDown aria-hidden="true" />
        </a>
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
          >
            <div className={styles.story}>
              <h3>{stage.title}</h3>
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
