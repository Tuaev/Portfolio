"use client";

import { type MouseEvent as ReactMouseEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { analyticsEnabled, choiceKey, chooseAnalytics, syncAnalytics, measurePage, preference, track } from "@/lib/analytics";
import { reviewEmail } from "@/lib/review";

export function Analytics() {
  const path = usePathname();
  const panel = useRef<HTMLElement>(null);
  const settings = useRef<HTMLButtonElement>(null);
  const openedFromFooter = useRef(false);
  const [panelMode, setPanelMode] = useState<"notice" | "settings" | null>(null);
  const visible = panelMode !== null;
  useEffect(() => {
    if (!analyticsEnabled) return;
    function sync() {
      const choice = preference();
      setPanelMode(choice === null ? "notice" : null);
      syncAnalytics(location.pathname, choice === true);
    }
    function onStorage(event: StorageEvent) {
      if (!event.key || event.key === choiceKey) sync();
    }
    function onClick(event: MouseEvent) {
      if (!event.defaultPrevented && event.target instanceof Element && event.target.closest("a")?.protocol === "mailto:") {
        track("email_clicked");
      }
    }
    sync();
    window.addEventListener("pageshow", sync);
    window.addEventListener("storage", onStorage);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("pageshow", sync);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("click", onClick);
    };
  }, []);
  useEffect(() => { measurePage(path); }, [path]);
  useEffect(() => {
    if (panelMode === "settings") panel.current?.focus();
  }, [panelMode]);

  function openSettings(event: ReactMouseEvent<HTMLButtonElement>) {
    openedFromFooter.current = event.currentTarget === settings.current;
    if (visible) panel.current?.focus();
    setPanelMode("settings");
  }

  function close() {
    setPanelMode(null);
    if (openedFromFooter.current) settings.current?.focus({ preventScroll: true });
    openedFromFooter.current = false;
  }

  function dismiss() {
    if (panelMode === "notice") choose(false);
    else close();
  }

  function choose(allow: boolean) {
    close();
    chooseAnalytics(allow);
  }

  return <>
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-4">
      <strong>© Soslan Tuaev</strong>
      <a href={`mailto:${reviewEmail}`} className="inline-link">{reviewEmail}</a>
      {analyticsEnabled && <button ref={settings} type="button" className="inline-link" aria-expanded={panelMode === "settings"} onClick={openSettings}>Cookie settings</button>}
      <Link href="/pricing">Pricing</Link>
      <Link href="/privacy">Privacy</Link>
      <a href="#top" className="inline-flex items-center gap-2">Back to top <ArrowUp aria-hidden="true" /></a>
    </footer>
    {visible && <aside ref={panel} tabIndex={-1} aria-label="Analytics cookies" className="analytics-choice"
      onKeyDown={event => { if (event.key === "Escape") dismiss(); }}>
      {panelMode === "notice" ? <>
        <p>This site uses analytics to measure visits. Optional cookies are off. <a className="inline-link" href="/privacy#cookies">Learn more</a></p>
        <div className="flex gap-3">
          <button type="button" onClick={openSettings}>Cookie settings</button>
          <button type="button" onClick={dismiss}>Dismiss</button>
        </div>
      </> : <>
        <p>Allow Google Analytics cookies to recognise repeat visits? Analytics runs without cookies if you decline. <a className="inline-link" href="/privacy#cookies">Privacy</a></p>
        <button type="button" className="absolute top-0 right-0 w-11" aria-label="Close cookie settings" onClick={close}><X aria-hidden="true" /></button>
        <div className="flex gap-3">
          <button type="button" onClick={() => choose(false)}>Decline</button>
          <button type="button" onClick={() => choose(true)}>Accept</button>
        </div>
      </>}
    </aside>}
  </>;
}
