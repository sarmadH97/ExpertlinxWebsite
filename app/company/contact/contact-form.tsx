"use client";

import { useRef, useState, type FormEvent } from "react";
import styles from "../company.module.css";

const topics = ["Dynamics 365", "Add-ons", "Azure & Cloud", "Power Platform", "Custom Web & Mobile Apps", "Odoo ERP", "Office infrastructure", "Events", "Careers", "Something else"];

export default function ContactForm({ compact = false, formId }: { compact?: boolean; formId?: string }) {
  const [status, setStatus] = useState<"idle" | "incomplete" | "draft" | "sending" | "sent" | "failed" | "limited">("idle");
  const sending = useRef(false);
  const endpoint = formId && /^[a-z0-9]+$/i.test(formId) ? `https://formspree.io/f/${formId}` : undefined;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (field: string) => String(data.get(field) ?? "").trim();
    const firstName = text("firstName");
    const lastName = text("lastName");
    const message = text("message");
    if (!firstName || (!compact && !lastName) || !message) {
      setStatus("incomplete");
      return;
    }

    const topic = text("topic");
    const subject = topic ? `ExpertLinx enquiry: ${topic}` : "ExpertLinx website enquiry";
    const name = [firstName, lastName].filter(Boolean).join(" ");
    if (endpoint) {
      data.set("name", name);
      data.set("message", message);
      data.delete("firstName");
      data.delete("lastName");
      sending.current = true;
      setStatus("sending");
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok) {
          setStatus(response.status === 429 ? "limited" : "failed");
          return;
        }
        form.reset();
        setStatus("sent");
      } catch {
        setStatus("failed");
      } finally {
        sending.current = false;
      }
      return;
    }

    const body = [
      `Name: ${name}`,
      `Work email: ${text("email")}`,
      ...(text("company") ? [`Company: ${text("company")}`] : []),
      ...(text("jobTitle") ? [`Job title: ${text("jobTitle")}`] : []),
      ...(text("country") ? [`Country: ${text("country")}`] : []),
      ...(text("phone") ? [`Phone: ${text("phone")}`] : []),
      "",
      message,
    ].join("\r\n");

    setStatus("draft");
    window.location.href = `mailto:sales@expertlinx.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form id="contact-form" className={styles.form} action={endpoint ?? "mailto:sales@expertlinx.com"} method="post" encType={endpoint ? undefined : "text/plain"} onSubmit={handleSubmit} aria-busy={status === "sending"}>
      <h2>Send us a message</h2>
      <p>{endpoint ? "Your message goes to the ExpertLinx team." : "We’ll prepare a draft in your email app for you to send."}</p>
      <div className={styles.formGrid}>
        <label>{compact ? "Full name" : "First name"} <span aria-hidden="true">*</span><input name="firstName" autoComplete={compact ? "name" : "given-name"} required maxLength={compact ? 120 : 60} /></label>
        {!compact && <label>Last name <span aria-hidden="true">*</span><input name="lastName" autoComplete="family-name" required maxLength={60} /></label>}
        <label>Email address <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Company name<input name="company" autoComplete="organization" maxLength={120} /></label>
        {!compact && <label>Job title<input name="jobTitle" autoComplete="organization-title" maxLength={100} /></label>}
        {!compact && <label>Country<input name="country" autoComplete="country-name" maxLength={100} /></label>}
        {!compact && <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={48} /></label>}
        <label>What can we help with?
          <select name="topic" defaultValue={compact ? "" : topics[0]}>
            {compact && <option value="">Select a topic (optional)</option>}
            {topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </label>
      </div>
      <label>Message <span aria-hidden="true">*</span><textarea name="message" rows={5} required placeholder="A few lines about your business and what you’d like to improve" /></label>
      {!compact && !endpoint && <p className={styles.formHint}>You can add attachments in your email app after opening the draft.</p>}
      <label className={styles.consent}><input type="checkbox" name="consent" required /> I agree that ExpertLinx may contact me about this enquiry.</label>
      <button className="pill pill-dark" type="submit" disabled={status === "sending"}>
        <b aria-hidden="true">↗</b>{status === "sending" ? "Sending…" : endpoint ? "Send message" : "Open email draft"}
      </button>
      {status === "incomplete" && <p role="alert">Please enter your {compact ? "name" : "first and last name"} and message.</p>}
      {status === "draft" && <p role="status">Your email app should open with your message ready to send. You can also email us at <a href="mailto:sales@expertlinx.com">sales@expertlinx.com</a>.</p>}
      {status === "sent" && <p role="status">Thanks. We’ve received your message and will get back to you.</p>}
      {status === "limited" && <p role="alert">The form is busy. Please wait a moment and try again.</p>}
      {status === "failed" && <p role="alert">We couldn’t confirm your submission. Try again or email <a href="mailto:sales@expertlinx.com">sales@expertlinx.com</a>.</p>}
    </form>
  );
}
