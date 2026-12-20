"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BatteryFull, Camera, CheckCheck, ChevronLeft, FileText, LockKeyhole, MessageCircle, Phone, Play, RotateCcw, Signal, Wifi } from "lucide-react";
import styles from "./QuoteDemo.module.css";
import { track } from "@/lib/analytics";

const jobs = [
  {
    title: "Roof repair · Dublin 15",
    message: "Water’s coming in around the chimney. Can you take a look this week?",
    photos: 3,
    scope: "Replace the damaged lead flashing around the chimney and check the surrounding slates.",
    price: "€850",
  },
  {
    title: "Gutter repair · Dublin 6",
    message: "The front gutter overflows every time it rains. Can you check the joint above the door?",
    photos: 2,
    scope: "Clear the front gutter, replace the leaking joint and test the flow to the downpipe.",
    price: "€320",
  },
];

type Screen = "lock" | "request" | "alert" | "telegram" | "call" | "whatsapp" | "quote";
const labels: Record<Screen, string> = {
  lock: "Example Telegram notification. Open the alert or start the demo.",
  request: "Choose a customer enquiry",
  alert: "New Telegram notification. Open the alert to continue.",
  telegram: "Telegram enquiry. Choose how to follow up.",
  call: "Phone call and site visit",
  whatsapp: "WhatsApp conversation",
  quote: "Draft quote after inspection",
};

function TelegramIcon() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={styles.telegram}>
      <circle cx="20" cy="20" r="20" fill="#259fdf" />
      <path fill="white" d="M8 19.3 30 10c1.7-.7 2 .3 1.8 1.6l-3.6 17c-.3 1.6-1.3 1.8-2.5 1L18 24c-1.5-1.1-.7-1.9.2-2.7l8.4-7c.5-.5.2-.8-.4-.4L15 21.3c-.9.6-1.6.7-2.5.4L8 20.5c-1-.3-1-.8 0-1.2Z" />
    </svg>
  );
}

export function QuoteDemo() {
  const [history, setHistory] = useState<Screen[]>(["lock"]);
  const [job, setJob] = useState(jobs[0]);
  const scene = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const screen = history[history.length - 1];
  const locked = screen === "alert" || screen === "lock";
  const dark = locked || screen === "call";
  const customer = job === jobs[0] ? "Aoife Murphy" : "John Byrne";

  // Wait until the notification itself will be visible on a small screen.
  useEffect(() => {
    const element = scene.current;
    if (!element || !window.IntersectionObserver) return;
    const threshold = Math.min(.8, window.innerHeight * .8 / element.offsetHeight);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= threshold) {
        setInView(true);
        observer.disconnect();
      }
    }, { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function navigate(next: Screen | "back") {
    if (screen === "lock" && history.length === 1) track("demo_started");
    if (next === "quote") track("demo_completed");
    scene.current?.focus({ preventScroll: true });
    scene.current?.scrollIntoView({ block: "nearest" });
    setHistory(previous => {
      if (next === "back") return previous.slice(0, -1);
      if (next === "request") return ["lock", "request"];
      return [...previous, next];
    });
  }

  return (
    <section className={styles.scene} ref={scene} tabIndex={-1} aria-label="Interactive roofing demo">
      <span className="sr-only" aria-live="polite">{labels[screen]}</span>
      <div className={styles.phone} data-screen={screen} data-waiting={!inView && screen === "lock"}>
        <div className={styles.glass}>
          <div className={styles.bar} data-dark={dark} aria-hidden="true">
            <span>{locked ? "" : "9:41"}</span><i />
            <span><Signal /><Wifi /><BatteryFull /></span>
          </div>
          <div className={styles.view} key={screen} data-screen={screen}>
            {locked ? (
              <>
                <Image src="/images/roofing.webp" alt="" width={1200} height={655} preload className={styles.wall} />
                <div className={styles.clock} aria-hidden="true">
                  <LockKeyhole />Monday, 9 March<b>9:41</b>
                </div>
                <button className={styles.alert} onClick={() => navigate("telegram")}>
                  <TelegramIcon />
                  <span>
                    <span className={styles.app}>Telegram <time>now</time></span>
                    <strong>New quote request</strong>
                    {job.title}
                    <span className={styles.hint}>Tap to open <ArrowRight /></span>
                  </span>
                </button>
                {screen === "lock" ?
                  <button className={styles.start} onClick={() => navigate("request")}><Play fill="currentColor" /> Try the demo</button> :
                  <button className={styles.start} onClick={() => navigate("back")}><ChevronLeft /> Back to request</button>}
              </>
            ) : (
              <>
                <div className={styles.header}>
                  <button aria-label="Back" onClick={() => navigate("back")}><ChevronLeft /></button>
                  <span>
                    {screen === "request" ? "Request a quote" : screen === "quote" ? "Quote preview" :
                      screen === "telegram" ? "Secure Top Roofing" : customer}
                    <small>{screen === "telegram" ? "Telegram · bot" : screen === "whatsapp" ? "WhatsApp" :
                      screen === "call" ? "Simulated call" : "Secure Top Roofing"}</small>
                  </span>
                  {screen === "telegram" ? <TelegramIcon /> : screen === "whatsapp" ? <MessageCircle /> : null}
                </div>
                {screen === "request" && (
                  <div className={styles.request}>
                    <label htmlFor="demo-job">Choose a sample job</label>
                    <select id="demo-job" value={job.title} onChange={event => setJob(jobs[event.target.selectedIndex])}>
                      {jobs.map(item => <option key={item.title}>{item.title}</option>)}
                    </select>
                    <b>Customer’s message</b>
                    <div className={styles.sample} key={job.title}>{job.message}</div>
                    <div className={styles.photos}><Camera /> {job.photos} photos attached</div>
                    <button className={styles.next} onClick={() => navigate("alert")}>Send sample request <ArrowRight /></button>
                  </div>
                )}
                {screen === "telegram" && (
                  <div className={styles.thread}>
                    <div className={styles.today}>Today</div>
                    <div className={styles.message}>
                      <b>New quote request</b>
                      <strong>{job.title}</strong>
                      {customer}
                      <p>{job.message}</p>
                      <div className={styles.photos}><Camera /> {job.photos} photos <time>9:41</time></div>
                    </div>
                    <div className={styles.options}>
                      <button onClick={() => navigate("call")}><Phone /> Call customer</button>
                      <button onClick={() => navigate("whatsapp")}><MessageCircle /> WhatsApp</button>
                    </div>
                  </div>
                )}
                {screen === "whatsapp" && (
                  <div className={styles.thread}>
                    <div className={styles.today}>Today</div>
                    <div className={styles.outgoing}>Thanks for the photos. Can I pop over on Thursday at 10 am?<time>9:41 <CheckCheck /></time></div>
                    <div className={styles.incoming}>
                      <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
                      <div>That’s perfect, see you then!<time>9:42</time></div>
                    </div>
                  </div>
                )}
                {screen === "call" && (
                  <div className={styles.call}>
                    <span><Phone /></span>
                    <div className={styles.wave} aria-hidden="true">{Array.from({ length: 19 }, (_, i) =>
                      <i key={i} style={{ animationDelay: `-${(i * 73) % 400}ms` }} />)}</div>
                    <strong>Site visit arranged</strong>
                    Thursday at 10 am
                  </div>
                )}
                {(screen === "call" || screen === "whatsapp") &&
                  <button className={styles.next} onClick={() => navigate("quote")}>See the quote after inspection <ArrowRight /></button>}
                {screen === "quote" && (
                  <>
                    <div className={styles.paper}>
                      <div><FileText /> Draft quote</div>
                      <strong>{job.title}</strong>
                      {job.scope}
                      <div>Estimate <b>{job.price}</b></div>
                    </div>
                    <div className={styles.extra}>Prepared from inspection notes for your approval. Quoting automation is an optional extra.</div>
                    <button className={styles.next} onClick={() => navigate("request")}><RotateCcw /> Try another job</button>
                  </>
                )}
              </>
            )}
          </div>
          <div className={styles.home} data-dark={dark} />
        </div>
      </div>
      <div className={styles.note}>Fictional example · No calls or messages are sent</div>
    </section>
  );
}
