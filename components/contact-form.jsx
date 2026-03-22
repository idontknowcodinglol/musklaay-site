"use client";

import { useState } from "react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const mailtoHref = `mailto:hello@musklaay.in?subject=${encodeURIComponent(
    `Website inquiry from ${formData.name || "a visitor"}`
  )}&body=${encodeURIComponent(formData.message || "Hi Muskaan, I would love to know more about Musklaay.")}`;

  return (
    <form className="card-surface p-6 sm:p-8">
      <div className="grid gap-5">
        <label className="field-shell">
          <span>Name</span>
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Your name" />
        </label>
        <label className="field-shell">
          <span>Email</span>
          <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="name@example.com" />
        </label>
        <label className="field-shell">
          <span>Message</span>
          <textarea
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us what you are planning or what you would like to order."
          />
        </label>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={mailtoHref} className="button-primary">
          Draft Email
        </a>
        <button type="button" className="button-secondary">
          Add form backend later
        </button>
      </div>
    </form>
  );
}
