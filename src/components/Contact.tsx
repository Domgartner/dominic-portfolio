"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { links } from "@/content/site";
import {
  countEmail,
  EMAILS_PER_HOUR,
  recentEmails,
  sendEmail,
} from "@/lib/sendEmail";
import Mailbox from "./Mailbox";
import Signature from "./Signature";

/** After a send: the card flies ("posting"), lands ("posted"), and the door closes ("sent"). */
type Status =
  | "idle"
  | "sending"
  | "posting"
  | "posted"
  | "sent"
  | "opened"
  | "failed"
  | "limit";

const notes: Partial<Record<Status, string>> = {
  opened: "Your email app should now be open with your message in it.",
  failed: `That didn't send. Please email ${links.email} instead.`,
  limit: `Sorry, only ${EMAILS_PER_HOUR} emails per hour are allowed.`,
};

/** How long each part of the send lasts, in ms. */
const OPEN = 400;
const FLIGHT = 1100;
const RAISE_FLAG = 650;
const SHOW_SENT = 5000;

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const line =
  "flex items-baseline gap-3 border-b-2 border-[#a99fc6] font-semibold transition-colors focus-within:border-signature";
const input =
  "pencil w-full min-w-0 bg-transparent py-[0.2em] leading-[1.3] outline-hidden";

function Postmark() {
  return (
    <div
      aria-hidden
      className="hidden h-[5.6em] items-center justify-end lg:flex"
    >
      <svg
        viewBox="0 0 190 112"
        fill="none"
        stroke="#6b5f8f"
        strokeWidth="2"
        className="z-1 -mr-[1.45em] h-[5.09em] w-[8.64em]"
      >
        <circle cx="56" cy="56" r="50" />
        <circle cx="56" cy="56" r="32" />
        <path d="M108 30q12-9 24 0t24 0 24 0M112 48q12-9 24 0t24 0 24 0M112 66q12-9 24 0t24 0 24 0M108 84q12-9 24 0t24 0 24 0" />
        <path
          id="postmark"
          d="M18.5 56a37.5 37.5 0 1 1 75 0a37.5 37.5 0 1 1 -75 0"
          stroke="none"
        />
        <text
          fill="#6b5f8f"
          stroke="none"
          fontSize="14"
          fontWeight="600"
          letterSpacing="1.3"
        >
          <textPath href="#postmark">{links.location}</textPath>
        </text>
      </svg>
      <div className="h-[5.55em] w-[4.73em] shrink-0 bg-[radial-gradient(circle_at_0.295em_0.295em,#0000_0.164em,#e9e3f7_0.182em)] bg-[length:0.591em_0.614em] bg-[position:-0.295em_-0.295em] p-[0.41em]">
        <div className="flex h-full items-center overflow-hidden bg-dusk">
          <Image
            src="/icons/automated-target-lock.webp"
            alt=""
            width={160}
            height={160}
            className="w-full scale-175"
          />
        </div>
      </div>
    </div>
  );
}

/** Speckles whatever it is applied to, like graphite on rough paper. */
function PencilGrain() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <filter id="pencil-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="1.1"
          numOctaves="2"
          seed="4"
        />
        <feColorMatrix
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.5"
          result="grain"
        />
        <feComposite in="SourceGraphic" in2="grain" operator="in" />
      </filter>
    </svg>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const sky = useRef<HTMLDivElement>(null);
  const place = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const landed = status === "posted" || status === "sent";
  const away = status === "posting" || landed;

  /** Points the postcard at the door of the mailbox. */
  const aim = () => {
    const from = place.current!.getBoundingClientRect();
    const to = sky.current!.getBoundingClientRect();
    const x = to.left + to.width * 0.283 - (from.left + from.width / 2);
    const y = to.top + to.height * 0.505 - (from.top + from.height / 2);
    place.current!.style.setProperty("--mailbox", `${x}px ${y}px`);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (recentEmails() >= EMAILS_PER_HOUR) return setStatus("limit");
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    setStatus("sending");
    try {
      const result = await sendEmail({
        name: text("name"),
        email: text("email"),
        subject: text("subject"),
        message: text("message"),
      });
      if (result === "opened") return setStatus("opened");
      countEmail();
      aim();
      box.current!.scrollIntoView({ block: "nearest", inline: "nearest" });
      setStatus("posting");
      await wait(OPEN + FLIGHT);
      form.reset();
      setStatus("posted");
      await wait(RAISE_FLAG);
      setStatus("sent");
      await wait(SHOW_SENT - RAISE_FLAG);
      setStatus("idle");
    } catch (error) {
      console.error("Contact form:", error);
      setStatus("failed");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-3.5 pt-[72px] pb-[200px] md:flex md:min-h-[min(100svh,max(780px,56vw))] md:flex-col md:justify-center md:pt-[78px] md:pb-1 md:pr-[3vw]"
    >
      <Mailbox
        skyRef={sky}
        boxRef={box}
        open={status === "posting" || status === "posted"}
        flag={landed}
      />

      <div
        ref={place}
        className={`relative mx-auto w-full max-w-[1180px] md:mr-0 md:w-[67vw] md:max-w-none lg:w-[56vw] lg:text-[length:min(1.4vw,2.5svh)] ${away ? "z-3" : "z-1"}`}
      >
        <div
          data-away={away}
          inert={away}
          style={
            {
              "--open": `${OPEN}ms`,
              "--flight": `${FLIGHT}ms`,
            } as CSSProperties
          }
          className="postcard grid -rotate-1 rounded-[10px] bg-white px-5 py-6 text-ink shadow-[0_40px_90px_#000b] md:grid-cols-2 md:px-6 md:rotate-[-1.6deg] lg:px-[2em] lg:py-[1.7em]"
        >
          <div className="flex flex-col border-b-2 border-[#d3cbe6] pb-4 md:border-r-2 md:border-b-0 md:pr-5 md:pb-0 lg:pr-[1.6em]">
            <h2 className="text-[46px] leading-none font-bold tracking-[-0.035em] whitespace-nowrap lg:text-[3.4em]">
              Reach Out!
            </h2>
            <p className="mt-4 max-w-[19em] text-lg leading-normal lg:text-[1.1em]">
              Feel free to contact me at any time. I am open to opportunities
              and feedback. I will get back to you as soon as possible!
            </p>
            <Signature />
          </div>

          <form
            onSubmit={submit}
            className="grid content-start gap-2.5 pt-3 md:pt-0 md:pl-5 lg:gap-[0.55em] lg:pl-[1.6em]"
          >
            <PencilGrain />
            <Postmark />
            <label className={line}>
              Name
              <input
                required
                name="name"
                autoComplete="name"
                className={input}
              />
            </label>
            <label className={line}>
              Email
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                className={input}
              />
            </label>
            <label className={line}>
              Subject
              <input required name="subject" className={input} />
            </label>
            <label className="font-semibold">
              Message
              <textarea
                required
                name="message"
                className="pencil block h-[4.5em] w-full resize-none bg-[repeating-linear-gradient(#0000_0_calc(1.5em-3px),var(--rule)_calc(1.5em-3px)_calc(1.5em-1px),#0000_calc(1.5em-1px)_1.5em)] bg-local leading-[1.5em] outline-hidden [--rule:#a99fc6] focus:[--rule:var(--color-signature)]"
              />
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="button-main disabled:opacity-60 lg:px-[1.5em]! lg:py-[0.75em]! lg:text-[0.95em]!"
              >
                {status === "sending" ? "Sending" : "Send"}
              </button>
              <p role="status" className="flex-1 leading-snug">
                {notes[status]}
              </p>
            </div>
          </form>
        </div>

        <div
          role="status"
          className="pointer-events-none absolute inset-0 grid content-end justify-items-center text-center md:content-center"
        >
          {landed && (
            <div className="panel-in max-w-[36em]">
              <p className="section-title">Sent successfully!</p>
              <p className="mt-4 text-lg leading-normal">
                Thanks for writing. I will get back to you as soon as possible!
              </p>
            </div>
          )}
        </div>
      </div>

      <address className="relative z-2 mx-1.5 mt-6 flex flex-wrap items-center gap-x-6 gap-y-0.5 text-lg not-italic md:mx-0 md:ml-auto md:max-w-[48vw] md:justify-end lg:max-w-[46vw] lg:text-[length:max(17px,min(1.2vw,2.1svh))]">
        <a
          className="underline underline-offset-4 hover:text-leaf"
          href={`mailto:${links.email}`}
        >
          {links.email}
        </a>
        <a
          className="hover:underline"
          href={`tel:+1${links.phone.replaceAll("-", "")}`}
        >
          {links.phone}
        </a>
        <span>{links.location}</span>
        <span className="flex gap-6">
          <a
            className="text-link"
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-link"
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </span>
      </address>
    </section>
  );
}
