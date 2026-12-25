"use client";

import { useState } from "react";
import Icon from "./Icon";

const initialState = {
  name: "",
  email: "",
  phone: "",
  checkin: "",
  checkout: "",
  guests: "2",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
    setError("");
  };

  const submitEnquiry = (event) => {
    event.preventDefault();
    const arrival = new Date(`${form.checkin}T00:00:00`);
    const departure = new Date(`${form.checkout}T00:00:00`);
    if (form.checkin && form.checkout && departure <= arrival) {
      setError("Your check-out date must be after your check-in date.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="contact-form-wrap">
      {submitted ? (
        <div className="form-success" role="status" aria-live="polite">
          <span className="eyebrow">Demo preview</span>
          <h3>Thank you, {form.name.trim().split(/\s+/)[0]}.</h3>
          <p>Your enquiry details are ready to review. This portfolio demo does not send or store submissions; connect an enquiry service before going live.</p>
          <button className="text-link" type="button" onClick={() => setSubmitted(false)}>Review your enquiry <Icon name="arrow" size={16} /></button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={submitEnquiry}>
          <div className="form-demo-note"><span className="form-demo-note__dot" /> Front-end demo · no booking or message is sent</div>
          <div className="form-row">
            <label className="form-field">Your name
              <input autoComplete="name" name="name" value={form.name} onChange={updateField} placeholder="How shall we address you?" required />
            </label>
            <label className="form-field">Email address
              <input autoComplete="email" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" required />
            </label>
          </div>
          <div className="form-row form-row--dates">
            <label className="form-field">Phone number <span className="form-field__optional">Optional</span>
              <input autoComplete="tel" name="phone" type="tel" value={form.phone} onChange={updateField} placeholder="+91 00000 00000" />
            </label>
            <label className="form-field">Check in
              <input name="checkin" type="date" value={form.checkin} onChange={updateField} min={new Date().toISOString().slice(0, 10)} required />
            </label>
            <label className="form-field">Check out
              <input name="checkout" type="date" value={form.checkout} onChange={updateField} min={form.checkin || new Date().toISOString().slice(0, 10)} required />
            </label>
            <label className="form-field">Guests
              <select name="guests" value={form.guests} onChange={updateField}>
                {[1, 2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>)}
              </select>
            </label>
          </div>
          <label className="form-field">A note for us <span className="form-field__optional">Optional</span>
            <textarea name="message" value={form.message} onChange={updateField} rows="3" placeholder="Tell us a little about the stay you have in mind." />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-submit-row">
            <button className="button button--dark" type="submit">Prepare enquiry <Icon name="arrow" size={16} /></button>
            <span>Thoughtful questions are always welcome.</span>
          </div>
        </form>
      )}
      <a className="whatsapp-link" href="#contact" aria-label="WhatsApp enquiry, demo placeholder">
        <span className="whatsapp-link__icon" aria-hidden="true"><Icon name="whatsapp" size={17} /></span>
        <span>Prefer WhatsApp? <strong>Contact destination to be configured for this demo.</strong></span>
        <Icon name="arrow" size={16} />
      </a>
    </div>
  );
}
