"use client";

import { useState } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { sendContactMessage } from "@/app/contact";
import { portfolioProfile } from "@/data/content";
import styles from "./ContactSection.module.css";

const feedback = {
  idle: "",
  sending: "Sending…",
  accepted: "Your message was accepted for delivery. Thanks for reaching out.",
  invalid: "Please check your name, email address and message.",
  busy: "Please try again in a minute or email me directly.",
  unavailable: "I couldn’t confirm delivery. Your draft is still here. You can also email me directly.",
};

export default function ContactSection({ canSend = false }: { canSend?: boolean }) {
  const [status, setStatus] = useState<keyof typeof feedback>("idle");
  const [copyStatus, setCopyStatus] = useState("");
  const { email } = portfolioProfile;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Select the address above and copy it manually.");
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const draft = new FormData(form);
    setStatus("sending");
    try {
      const result = await sendContactMessage(draft);
      if (result === "accepted") form.reset();
      setStatus(result);
    } catch {
      setStatus("unavailable");
    }
  }

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.container}>
        <div>
          <h2 id="contact-title">Let’s talk.</h2>
          <p>Have a role in mind or a question about a project? I’d love to hear from you.</p>
          <a className={styles.address} href={`mailto:${email}`}>{email}</a>
        </div>
        <div>
          <div className={styles.actions}>
            <a className={styles.primary} href={`mailto:${email}`}>
              Write an email <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <button type="button" onClick={copyEmail}>
              Copy email <Copy size={16} aria-hidden="true" />
            </button>
          </div>
          <p role="status">{copyStatus}</p>
          {canSend && (
            <form onSubmit={submit} onChange={() => setStatus("idle")}>
              <fieldset disabled={status === "sending"}>
                <label>Name<input required name="name" autoComplete="name" maxLength={100} /></label>
                <label>Email<input required name="email" type="email" autoComplete="email" maxLength={254} /></label>
                <label hidden>Website<input name="website" autoComplete="off" tabIndex={-1} /></label>
                <label>Message<textarea required name="message" rows={4} maxLength={4000} /></label>
                <button type="submit" className={styles.primary}>
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
              </fieldset>
              <p role="status">{feedback[status]}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
