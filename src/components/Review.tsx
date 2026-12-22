"use client";

import { ArrowRight, ArrowUpRight, Copy, Mail, X } from "lucide-react";
import Script from "next/script";
import { animate } from "motion/mini";
import { track } from "@/lib/analytics";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { customMessage, enquiryLink, isPlan, projectMessage, reviewEmail, reviewMessage, validReplyEmail, websiteAddress, type Kind, type Plan } from "@/lib/review";

function showEnquiry(event: MouseEvent<HTMLAnchorElement>) {
  const dialog = document.getElementById(event.currentTarget.getAttribute("aria-controls") ?? "");
  if (!(dialog instanceof HTMLDialogElement) || !dialog.showModal) return;

  event.preventDefault();
  dialog.dataset.plan = event.currentTarget.dataset.plan ?? "";
  if (isPlan(dialog.dataset.plan)) track("plan_selected", dialog.dataset.plan);
  dialog.showModal();
  dialog.querySelector<HTMLElement>("form:not([hidden]) input, form:not([hidden]) textarea")?.focus({ preventScroll: true });
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    animate(
      dialog,
      { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] },
      { duration: 0.23, ease: "easeOut" },
    );
  }
}

export function ReviewButton({ compact = false, inline = false }: { compact?: boolean; inline?: boolean }) {
  return (
    <a
      href={enquiryLink("review")}
      className={inline ? "review-link" : compact ? "compact" : "primary"}
      aria-haspopup="dialog"
      aria-controls="review"
      onClick={showEnquiry}
    >
      {inline ? <>Get a free 5-minute video review <ArrowUpRight aria-hidden="true" /></> : compact ? <>Free review <ArrowUpRight aria-hidden="true" /></> :
        <>Get my free video review <ArrowRight aria-hidden="true" /></>}
    </a>
  );
}

export function ProjectButton({ plan, label = "Discuss my website" }: { plan?: Plan; label?: string }) {
  return (
    <a
      href={enquiryLink("project", plan)}
      data-plan={plan}
      className="primary"
      aria-haspopup="dialog"
      aria-controls="project"
      onClick={showEnquiry}
    >
      {label} <ArrowRight aria-hidden="true" />
    </a>
  );
}

export function CustomButton({ nav = false }: { nav?: boolean }) {
  return (
    <a
      href={enquiryLink("custom")}
      className={nav ? undefined : "archive-link"}
      aria-haspopup="dialog"
      aria-controls="custom"
      onClick={showEnquiry}
    >
      {nav ? "Get in touch" : <>Discuss your project <ArrowRight aria-hidden="true" /></>}
    </a>
  );
}

export function ReviewDialog() {
  return (
    <>
      <EnquiryDialog kind="review" />
      <EnquiryDialog kind="project" />
      <EnquiryDialog kind="custom" />
    </>
  );
}

type Draft = ReturnType<typeof reviewMessage>;
type Result = { status: "sending" | "success" | "email" | "failed" | "uncertain"; draft: Draft };
type Turnstile = {
  render: (node: HTMLElement, options: {
    sitekey: string;
    action: Kind;
    size: "compact" | "flexible";
    retry: "never";
    "response-field": false;
    callback: (token: string) => void;
    "expired-callback": () => void;
    "error-callback": () => boolean;
    "timeout-callback": () => void;
  }) => string;
  remove: (id: string) => void;
};

const endpoint = "/api/enquiries";

function Verification({ siteKey, kind, onToken, onUnavailable }: {
  siteKey: string;
  kind: Kind;
  onToken: (token: string) => void;
  onUnavailable: (siteKey: null) => void;
}) {
  const node = useRef<HTMLDivElement>(null);
  const [script, setScript] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    if (script === "loading") {
      const timeout = setTimeout(() => onUnavailable(null), 12000);
      return () => clearTimeout(timeout);
    }
    if (!node.current) return;
    const turnstile = (window as Window & { turnstile?: Turnstile }).turnstile;
    if (script === "failed" || !turnstile) return onUnavailable(null);
    let active = true;
    const fail = () => {
      if (active) onUnavailable(null);
      return true;
    };
    try {
      const id = turnstile.render(node.current, {
        sitekey: siteKey,
        action: kind,
        size: node.current.clientWidth < 300 ? "compact" : "flexible",
        retry: "never",
        "response-field": false,
        callback: (token) => { if (active) onToken(token); },
        "expired-callback": () => { if (active) onToken(""); },
        "error-callback": fail,
        "timeout-callback": fail,
      });
      return () => {
        active = false;
        turnstile.remove(id);
      };
    } catch {
      fail();
    }
  }, [script, siteKey, kind, onToken, onUnavailable]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onLoad={() => setScript("ready")}
        onReady={() => setScript("ready")}
        onError={() => setScript("failed")}
      />
      <div className="mt-4 flex justify-center" ref={node} />
    </>
  );
}

function EnquiryDialog({ kind }: { kind: Kind }) {
  const project = kind !== "review";
  const custom = kind === "custom";
  const form = useRef<HTMLFormElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const sending = useRef(false);
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState<Plan>();
  // undefined while loading, null for email fallback, empty string for local submissions.
  const [siteKey, setSiteKey] = useState<string | null>();
  const [token, setToken] = useState("");
  const [result, setResult] = useState<Result>();
  const [feedback, setFeedback] = useState("");
  const pending = result?.status === "sending";
  const checking = siteKey === undefined || (!!siteKey && !token);
  const fallback = siteKey === null;

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6500);
    let active = true;
    async function configure() {
      try {
        const response = await fetch(endpoint, { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error();
        const config = await response.json();
        const validKey = config.siteKey === null || (typeof config.siteKey === "string" && config.siteKey.trim());
        if (active) setSiteKey(config.available === true && validKey ? config.siteKey ?? "" : null);
      } catch {
        if (active) setSiteKey(null);
      } finally {
        clearTimeout(timeout);
      }
    }
    void configure();
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (result) title.current?.focus();
    else form.current?.querySelector<HTMLElement>("input, textarea")?.focus();
  }, [open, result]);

  async function sendRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || result) return;
    const useEmail = fallback || (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email";
    if (!useEmail && checking) return;
    const fields = event.currentTarget.elements;
    const business = fields.namedItem("business") as HTMLTextAreaElement | null;
    const website = fields.namedItem("website") as HTMLInputElement;
    const email = fields.namedItem("email") as HTMLInputElement;
    const companyUrl = fields.namedItem("companyUrl") as HTMLInputElement;
    if (business && !business.value.trim()) {
      business.setCustomValidity(custom ? "Tell me a little about your project." : "Tell me what you do and where you work.");
      business.reportValidity();
      return;
    }
    const address = websiteAddress(website.value);
    const replyTo = email.value.trim();
    if (!address && (website.required || website.value.trim())) {
      website.setCustomValidity("Enter a website address such as example.ie");
      website.reportValidity();
      return;
    }
    if (!validReplyEmail(replyTo)) {
      email.setCustomValidity("Enter a full email address, such as you@example.ie.");
      email.reportValidity();
      return;
    }
    const description = business?.value.trim() ?? "";
    const draft = custom ? customMessage(description, replyTo, address)
      : project ? projectMessage(description, replyTo, address, plan) : reviewMessage(address ?? "", replyTo);
    if (useEmail) {
      setResult({ status: "email", draft });
      return;
    }

    sending.current = true;
    setResult({ status: "sending", draft });
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          kind, plan, website: address ?? "", email: replyTo, business: description,
          companyUrl: companyUrl.value, turnstileToken: token,
        }),
      });
      const data = await response.json();
      if (response.ok && data?.ok === true) {
        setResult({ status: "success", draft });
        if (project) track("project_enquiry", custom ? "custom" : plan);
        else track("review_requested");
      }
      else if (data?.uncertain === false || response.status >= 400 && response.status < 500 && response.status !== 408) {
        setResult({ status: "failed", draft });
      } else setResult({ status: "uncertain", draft });
    } catch {
      setResult({ status: "uncertain", draft });
    } finally {
      clearTimeout(timeout);
      sending.current = false;
    }
  }

  async function copyRequest() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.draft.body);
      setFeedback("Copied. Paste the request into your email app.");
    } catch {
      setFeedback("Select the message above and copy it into your email app.");
    }
  }

  function edit() {
    setFeedback("");
    setToken("");
    setResult(undefined);
  }

  const heading = result ? {
    sending: "Sending your request…",
    success: "Request received",
    email: "Send your request by email",
    failed: "Your request wasn’t sent",
    uncertain: "Delivery unconfirmed",
  }[result.status] : custom ? "What would you like to build?"
    : project ? "Tell me about your business" : "Get your free video review";

  return (
    <dialog
      id={kind}
      aria-labelledby={`${kind}-title`}
      onFocus={(event) => {
        if (open) return;
        const selected = event.currentTarget.dataset.plan;
        if (!result) setPlan(kind === "project" && isPlan(selected) ? selected : undefined);
        setOpen(true);
      }}
      onClose={() => {
        setOpen(false);
        setSiteKey(undefined);
        // Keep the outcome for the next open if the visitor closes while sending.
        if (sending.current) return;
        edit();
        form.current?.reset();
        form.current?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")
          .forEach((field) => field.setCustomValidity(""));
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="relative p-6 sm:p-10">
        <button
          type="button"
          className="absolute right-2 top-2 w-11 rounded-full hover:bg-shade"
          aria-label={project ? "Close project enquiry" : "Close review form"}
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
        >
          <X aria-hidden="true" />
        </button>
        <h2 id={`${kind}-title`} ref={title} tabIndex={-1} className="focus:outline-none">{heading}</h2>
        <form ref={form} onSubmit={sendRequest} hidden={!!result}>
          {project ? (
            <>
              <p>{custom ? "Tell me a little about your idea, who it’s for and what you’d like it to do. I’ll reply by email."
                : plan
                ? <>You’re asking about the <strong>{plan} plan</strong>. I’ll email you a proposal. No payment or commitment.</>
                : "I’ll explain what the build includes for your business and when I can start."}</p>
              <label>
                {custom ? "Your project" : "What do you do and where?"}
                <textarea
                  name="business"
                  placeholder={custom ? "I’d like a portfolio to show my photography." : "We fit kitchens across Cork."}
                  rows={custom ? 3 : 2}
                  maxLength={400}
                  required
                  onChange={(event) => event.target.setCustomValidity("")}
                />
              </label>
            </>
          ) : (
            <p>I’ll email you a 5-minute video showing three changes to help local customers find you and ask for a quote. No sales call or obligation.</p>
          )}
          <label>
            {project ? "Current website (optional)" : "Your website"}
            <input
              name="website"
              inputMode="url"
              autoComplete="url"
              autoCapitalize="off"
              spellCheck="false"
              placeholder={custom ? "example.ie" : "yourbusiness.ie"}
              maxLength={400}
              required={!project}
              onChange={(event) => event.target.setCustomValidity("")}
            />
          </label>
          <label>
            {project ? "Your email" : "Where can I send the video?"}
            <input name="email" type="email" autoComplete="email" placeholder={custom ? "you@example.ie" : "you@yourbusiness.ie"} maxLength={254} required
              onChange={(event) => event.target.setCustomValidity("")} />
          </label>
          <div hidden>
            <label>
              Leave this field blank
              <input name="companyUrl" autoComplete="off" tabIndex={-1} />
            </label>
          </div>
          {open && !result && siteKey && (
            <Verification siteKey={siteKey} kind={kind} onToken={setToken} onUnavailable={setSiteKey} />
          )}
          <small className="mt-4">
            {fallback ? "The form is unavailable. You can send your request from your email app." :
              "This form sends your details to Soslan via Telegram."}{" "}
            <a className="inline-link" href="/privacy" target="_blank" rel="noopener noreferrer">Privacy</a>
          </small>
          <button
            type="submit"
            className="primary mt-5 w-full disabled:cursor-wait disabled:opacity-65"
            disabled={checking}
          >
            {checking ? "Checking…" : fallback ? "Prepare email" : project ? "Send enquiry" : "Request free review"}
            <ArrowRight aria-hidden="true" />
          </button>
          {checking && (
            <button type="submit" value="email" className="mt-1 w-full text-sm font-medium">
              Use email instead
            </button>
          )}
        </form>
        {pending && <p role="status">Waiting for delivery confirmation.</p>}
        {result?.status === "success" && (
          <div>
            <p role="status">{project ? "Thanks. I’ll email you about your project." : "Thanks. I’ll send the video to your email address."}</p>
            <button type="button" className="primary mt-5 w-full" onClick={(event) => event.currentTarget.closest("dialog")?.close()}>Done</button>
          </div>
        )}
        {result && !pending && result.status !== "success" && (
          <div>
            {result.status === "uncertain" && (
              <p role="alert" className="mb-3">Your request may have arrived. To avoid a duplicate, please check with me before sending it again.</p>
            )}
            <p>
              {result.status === "uncertain" ? "Contact me at " : "You can email your request to "}
              <strong>{reviewEmail}</strong>.
            </p>
            <div className="my-5 rounded-xl bg-shade p-4 text-sm wrap-anywhere whitespace-pre-wrap select-text">
              {result.draft.body}
            </div>
            <a href={result.draft.href} className="primary w-full">
              Open email app <Mail aria-hidden="true" />
            </a>
            <div className="mt-2 flex justify-between text-sm font-medium">
              <button onClick={edit} type="button">Edit details</button>
              <button onClick={copyRequest} type="button"><Copy aria-hidden="true" />Copy message</button>
            </div>
            <small role="status">{feedback}</small>
          </div>
        )}
      </div>
    </dialog>
  );
}
