import { ArrowRight } from "lucide-react";

export function RoofingResults() {
  return (
    <section className="wrap home-results" id="case-study" aria-labelledby="roofing-title">
      <div>
        <h2 id="roofing-title">Secure Top Roofing</h2>
        <small>15 Dec 2025 – 14 Dec 2026</small>
      </div>
      <dl>
        <div><dt>Estimated enquiries</dt><dd>175–250</dd></div>
        <div><dt>Website quote requests</dt><dd>45</dd></div>
        <div><dt>Paid ad spend</dt><dd>€0</dd></div>
      </dl>
      <a href="/case-studies/secure-top-roofing" className="archive-link">
        Read the case study <ArrowRight aria-hidden="true" />
      </a>
      <small className="results-note">
        As a director, I estimate we received 175–250 enquiries by phone and online. That includes the 45 quote requests we recorded through the website.
      </small>
    </section>
  );
}
