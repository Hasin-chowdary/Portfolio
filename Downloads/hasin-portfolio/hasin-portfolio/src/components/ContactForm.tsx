"use client";

import { Check, Copy, Info, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { track } from "./Analytics";

/**
 * Contact form.
 * - Sends to Formspree (profile.formEndpoint, or NEXT_PUBLIC_FORM_ENDPOINT if set).
 * - With no endpoint it validates the message and says plainly that nothing was sent,
 *   offering to open it in the visitor's email app or copy it instead.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || profile.formEndpoint || "";

type Status = "idle" | "sending" | "sent" | "error" | "no-backend";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [draft, setDraft] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);

  const mailto = profile.email
    ? `mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${draft.name || "your portfolio"}`)}&body=${encodeURIComponent(
        `${draft.message}\n\n${draft.name}${draft.email ? ` (${draft.email})` : ""}`,
      )}`
    : null;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    if (!ENDPOINT) {
      setStatus("no-backend");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(draft),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      track("generate_lead", { method: "contact_form" });
      setDraft({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${draft.message}\n\n${draft.name} ${draft.email}`.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable; the text stays in the form */
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-ink-950/60 px-4 py-3 text-[16px] text-white placeholder:text-fog/60 transition-colors focus:border-sky/60 focus:outline-none focus:ring-2 focus:ring-sky/20";

  return (
    <form onSubmit={onSubmit} noValidate={false} className="panel space-y-5 p-6 sm:p-8" aria-describedby="form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm text-mist">Name</span>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            className={field}
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-mist">Email</span>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={draft.email}
            onChange={(e) => setDraft({ ...draft, email: e.target.value })}
            className={field}
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm text-mist">Message</span>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          rows={5}
          value={draft.message}
          onChange={(e) => setDraft({ ...draft, message: e.target.value })}
          className={`${field} resize-y`}
          placeholder="What would you like to talk about?"
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-sky px-6 text-[15px] font-medium text-ink-950 transition-colors hover:bg-white disabled:opacity-60"
        >
          <Send className="size-4" aria-hidden="true" />
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {!ENDPOINT && status === "idle" && (
          <p id="form-note" className="flex items-center gap-2 text-sm text-fog">
            <Info className="size-4 shrink-0" aria-hidden="true" /> Not connected to a mail service yet
          </p>
        )}
      </div>

      <div aria-live="polite">
        {status === "sent" && (
          <p className="rounded-xl border border-sky/30 bg-sky/10 p-4 text-sm text-white">Thanks, your message was sent.</p>
        )}
        {status === "error" && (
          <p className="rounded-xl border border-signal/40 bg-signal/10 p-4 text-sm text-white">
            Something went wrong and the message was not sent. Please try again or use email directly.
          </p>
        )}
        {status === "no-backend" && (
          <div className="rounded-xl border border-signal/40 bg-signal/10 p-4 text-sm text-white">
            <p>
              <strong className="font-medium">Your message has not been sent.</strong> This form isn&apos;t connected to a mail
              service yet. You can send it from your own email app instead{profile.email ? <> to <span className="text-sky">{profile.email}</span></> : null}.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {mailto && (
                <a href={mailto} className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 font-medium text-ink-950 hover:bg-sky">
                  <Mail className="size-4" aria-hidden="true" /> Open in email app
                </a>
              )}
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/30 px-4 font-medium hover:bg-white/10"
              >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                {copied ? "Copied" : "Copy message"}
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
