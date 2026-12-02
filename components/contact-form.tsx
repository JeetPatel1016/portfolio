"use client";

import { useActionState } from "react";
import { sendEmail, type ContactState } from "@/actions/sendEmail";
import { contactTopics } from "@/lib/contact";

const initialState: ContactState = { status: "idle" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendEmail, initialState);
  const invalid = state.status === "error" ? state.field : undefined;

  return (
    <form action={formAction} aria-labelledby="contact-title" className="rs-card" style={{ flex: "1 1 440px", minWidth: 0, gap: 20 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        <div className="rs-field" style={{ flex: "1 1 180px", minWidth: 0 }}>
          <label htmlFor="cf-name" className="rs-label">Name</label>
          <input id="cf-name" name="name" className="rs-input" type="text" autoComplete="name" maxLength={200} placeholder="Ada Lovelace" />
        </div>
        <div className="rs-field" style={{ flex: "1 1 180px", minWidth: 0 }}>
          <label htmlFor="cf-email" className="rs-label">Email</label>
          <input
            id="cf-email"
            name="senderEmail"
            className="rs-input"
            type="email"
            required
            maxLength={500}
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={invalid === "senderEmail" || undefined}
          />
        </div>
      </div>
      <div className="rs-field">
        <label htmlFor="cf-topic" className="rs-label">What&apos;s it about?</label>
        <select id="cf-topic" name="topic" className="rs-input" defaultValue={contactTopics[0]}>
          {contactTopics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="rs-field">
        <label htmlFor="cf-msg" className="rs-label">Message</label>
        <textarea
          id="cf-msg"
          name="message"
          className="rs-input"
          rows={5}
          required
          maxLength={5000}
          placeholder="Your message"
          aria-invalid={invalid === "message" || undefined}
        />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 20px", alignItems: "center", justifyContent: "flex-end" }}>
        <p role="status" aria-live="polite" className="jp-form-status" data-status={state.status} style={{ marginRight: "auto" }}>
          {state.message}
        </p>
        <button type="submit" className="rs-btn rs-btn-primary" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
