import { ShieldCheck, Smartphone } from "lucide-react";

export function Guarantees() {
  return (
    <div className="guarantees">
      <div className="guarantee">
        <ShieldCheck aria-hidden="true" />
        <div>
          <h3>Approve the homepage first</h3>
          <p>If you’re still unhappy with the homepage after one revision, you can walk away and I’ll refund your deposit in full.</p>
        </div>
      </div>
      <div className="guarantee">
        <Smartphone aria-hidden="true" />
        <div>
          <h3>See an enquiry arrive before you pay the balance</h3>
          <p>We’ll send a test request with photos together. I’ll fix any issues before I ask for the final €1,000.</p>
        </div>
      </div>
    </div>
  );
}
