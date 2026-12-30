"use client";

import { FormEvent, useState } from "react";

// Left empty so WhatsApp asks who to send to. Add the business number
// (country code, no "+" or spaces) once they confirm it takes orders there.
const WHATSAPP_NUMBER = "";

export default function CustomOrder() {
  const [errors, setErrors] = useState<{ phone?: string; date?: string }>({});
  const [link, setLink] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key)).trim();

    // The browser checks required fields; these two need their own rules.
    const found: typeof errors = {};
    if (value("phone").replace(/\D/g, "").length < 10) found.phone = "Enter a full phone number.";
    const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time
    if (value("date") < today) found.date = "Choose today or a later date.";
    setErrors(found);
    setLink("");
    if (Object.keys(found).length > 0) return;

    const message = [
      "Hello, I'd like to ask about a custom cake.",
      `Name: ${value("name")}`,
      `Phone: ${value("phone")}`,
      `Occasion: ${value("occasion")}`,
      `Date needed: ${value("date")}`,
      `Cake idea: ${value("idea")}`,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="custom-order" className="custom" aria-labelledby="custom-title">
      <h2 id="custom-title">Have a cake in mind?</h2>
      <p>Tell us about it and send your enquiry on WhatsApp.</p>

      <form onSubmit={handleSubmit}>
        <label>
          Your name
          <input name="name" autoComplete="name" required maxLength={60} />
        </label>
        <label>
          Phone number
          <input name="phone" type="tel" autoComplete="tel" required maxLength={20}
            aria-invalid={!!errors.phone} aria-describedby="phone-error" />
          <span id="phone-error" className="error">{errors.phone}</span>
        </label>
        <label>
          Occasion
          <select name="occasion" required defaultValue="">
            <option value="" disabled>Choose one</option>
            {["Birthday", "Wedding", "Engagement", "Children's party", "Something else"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label>
          Date needed
          <input name="date" type="date" required aria-invalid={!!errors.date} aria-describedby="date-error" />
          <span id="date-error" className="error">{errors.date}</span>
        </label>
        <label className="wide">
          Your cake idea
          <textarea name="idea" rows={4} required maxLength={500} placeholder="Size, flavour, colours, message on the cake" />
        </label>
        <button type="submit" className="button wide">Send on WhatsApp</button>
        <p className="wide" role="status">
          {link && (
            <>
              Your message is ready. Press send in WhatsApp. If it did not open,{" "}
              <a href={link} target="_blank" rel="noopener noreferrer"><u>open it here</u></a>.
            </>
          )}
        </p>
      </form>
    </section>
  );
}
