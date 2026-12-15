"use client";

import { useState, type FormEvent } from "react";
import styles from "../company.module.css";

const topics = ["Dynamics 365", "Add-ons", "Azure & Cloud", "Power Platform", "Custom Web & Mobile Apps", "Odoo ERP", "Office infrastructure", "Events", "Careers", "Something else"];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "incomplete" | "draft">("idle");

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (field: string) => String(data.get(field) ?? "").trim();
    const firstName = text("firstName");
    const lastName = text("lastName");
    const message = text("message");
    if (!firstName || !lastName || !message) {
      setStatus("incomplete");
      return;
    }

    const subject = `ExpertLinx enquiry: ${text("topic")}`;
    const body = [
      `Name: ${firstName} ${lastName}`,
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
    <form className={styles.form} action="mailto:sales@expertlinx.com" method="post" encType="text/plain" onSubmit={prepareDraft}>
      <h2>Send us a message</h2>
      <p>We’ll prepare a draft in your email app for you to send.</p>
      <div className={styles.formGrid}>
        <label>First name <span aria-hidden="true">*</span><input name="firstName" autoComplete="given-name" required maxLength={60} /></label>
        <label>Last name <span aria-hidden="true">*</span><input name="lastName" autoComplete="family-name" required maxLength={60} /></label>
        <label>Email address <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Company name<input name="company" autoComplete="organization" maxLength={120} /></label>
        <label>Job title<input name="jobTitle" autoComplete="organization-title" maxLength={100} /></label>
        <label>Country<input name="country" autoComplete="country-name" maxLength={100} /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={48} /></label>
        <label>What can we help with?
          <select name="topic">{topics.map((topic) => <option key={topic}>{topic}</option>)}</select>
        </label>
      </div>
      <label>Message <span aria-hidden="true">*</span><textarea name="message" rows={5} required placeholder="A few lines about your business and what you’d like to improve" /></label>
      <p className={styles.formHint}>You can add attachments in your email app after opening the draft.</p>
      <label className={styles.consent}><input type="checkbox" name="consent" required /> I agree that ExpertLinx may contact me about this enquiry.</label>
      <button className="pill pill-dark" type="submit"><b aria-hidden="true">↗</b>Open email draft</button>
      {status === "incomplete" && <p role="alert">Please enter your first name, last name and message.</p>}
      {status === "draft" && <p role="status">Your email app should open with your message ready to send. You can also email us at <a href="mailto:sales@expertlinx.com">sales@expertlinx.com</a>.</p>}
    </form>
  );
}
