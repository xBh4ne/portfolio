"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Translations } from "@/locales";

type FormLabels = Translations["contactMe"]["form"];

export default function ContactForm({ form }: { form: FormLabels }) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const email = form.submit.email;

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { name, email: senderEmail, subject, message } = values;
    const body = `${form.name.label}: ${name}\n${form.email.label}: ${senderEmail}\n\n${message}`;
    const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(form.opening);
    window.location.href = mailto;
  };

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
    >
      <div className="contact-form__row">
        <div className="field">
          <label className="field__label" htmlFor="contact-name">
            {form.name.label}
          </label>
          <input
            className="field__input"
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={form.name.placeholder}
            value={values.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="contact-email">
            {form.email.label}
          </label>
          <input
            className="field__input"
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={form.email.placeholder}
            value={values.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="contact-subject">
          {form.subject.label}
        </label>
        <input
          className="field__input"
          id="contact-subject"
          name="subject"
          type="text"
          placeholder={form.subject.placeholder}
          value={values.subject}
          onChange={handleChange}
          required
        />
      </div>

      <div className="field">
        <label className="field__label" htmlFor="contact-message">
          {form.message.label}
        </label>
        <textarea
          className="field__input field__input--textarea"
          id="contact-message"
          name="message"
          rows={5}
          placeholder={form.message.placeholder}
          value={values.message}
          onChange={handleChange}
          required
        />
      </div>

      <p className="contact-form__note" id="contact-form-note">
        {form.note}
      </p>

      <button type="submit" className="btn btn--primary contact-form__submit">
        {form.submit.label}
        <span className="btn__icon" aria-hidden="true">
          <ArrowUpRight size={17} />
        </span>
      </button>

      <p
        className="contact-form__status"
        id="contact-form-status"
        role="status"
        aria-live="polite"
      >
        {status}
      </p>

      <p className="contact-form__direct">
        {form.direct} <a href={`mailto:${email}`}>{email}</a>
      </p>
    </form>
  );
}
