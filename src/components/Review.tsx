"use client";

import { ArrowRight, ArrowUpRight, Copy, Mail, X } from "lucide-react";
import { animate } from "motion/mini";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { reviewEmail, reviewMessage, websiteAddress } from "@/lib/review";

function showReview(event: MouseEvent<HTMLAnchorElement>) {
  const dialog = document.getElementById("review");
  if (!(dialog instanceof HTMLDialogElement) || !dialog.showModal) return;

  event.preventDefault();
  dialog.showModal();
  dialog.querySelector("input")?.focus({ preventScroll: true });
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    animate(
      dialog,
      { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] },
      { duration: 0.23, ease: "easeOut" },
    );
  }
}

export function ReviewButton({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={`mailto:${reviewEmail}?subject=Free%20website%20review`}
      className={compact ? "compact" : "primary"}
      aria-haspopup="dialog"
      aria-controls="review"
      onClick={showReview}
    >
      {compact ? <>Free review <ArrowUpRight aria-hidden="true" /></> :
        <>Get my free website review <ArrowRight aria-hidden="true" /></>}
    </a>
  );
}

export function ReviewDialog() {
  const form = useRef<HTMLFormElement>(null);
  const mailLink = useRef<HTMLAnchorElement>(null);
  const [message, setMessage] = useState<ReturnType<typeof reviewMessage>>();
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!form.current?.closest("dialog")?.open) return;
    const target = message ? mailLink.current : form.current.querySelector("input");
    target?.focus();
  }, [message]);

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const website = event.currentTarget.elements.namedItem("website") as HTMLInputElement;
    const email = event.currentTarget.elements.namedItem("email") as HTMLInputElement;
    const address = websiteAddress(website.value);
    if (!address) {
      website.setCustomValidity("Enter a website address such as yourbusiness.ie");
      website.reportValidity();
      return;
    }
    setMessage(reviewMessage(address, email.value.trim()));
  }

  async function copyRequest() {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message.body);
      setFeedback("Copied. Paste the request into your email app.");
    } catch {
      setFeedback("Select the message above and copy it into your email app.");
    }
  }

  function edit() {
    setFeedback("");
    setMessage(undefined);
  }

  return (
    <dialog
      id="review"
      aria-labelledby="review-title"
      onClose={() => {
        edit();
        form.current?.reset();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="relative p-6 sm:p-10">
        <button
          type="button"
          className="absolute right-2 top-2 w-11 rounded-full hover:bg-shade"
          aria-label="Close review form"
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
        >
          <X aria-hidden="true" />
        </button>
        <h2 id="review-title">{message ? "Send your request" : "Get your free website review"}</h2>
        <form ref={form} onSubmit={prepareRequest} hidden={!!message}>
          <p>I’ll show you three changes to help local customers find you and ask for a quote.</p>
          <label>
            Your website
            <input
              name="website"
              inputMode="url"
              autoComplete="url"
              autoCapitalize="off"
              spellCheck="false"
              placeholder="yourbusiness.ie"
              maxLength={400}
              required
              onChange={(event) => event.target.setCustomValidity("")}
            />
          </label>
          <label>
            Where can I send the video?
            <input name="email" type="email" autoComplete="email" placeholder="you@yourbusiness.ie" maxLength={254} required />
          </label>
          <button type="submit" className="primary mt-6 w-full">
            Prepare email <ArrowRight aria-hidden="true" />
          </button>
          <small className="mt-3 text-center">You’ll send the request from your email app.</small>
        </form>
        {message && (
          <div>
            <p>Send this message to <strong>{reviewEmail}</strong> to request your review.</p>
            <div className="my-5 rounded-xl bg-shade p-4 text-sm wrap-anywhere whitespace-pre-wrap select-text">
              {message.body}
            </div>
            <a href={message.href} className="primary w-full" ref={mailLink}>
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
