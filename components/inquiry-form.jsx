"use client";

import { useEffect, useMemo, useState } from "react";

import { buildWhatsAppLink, featuredExperiences, serviceCategories } from "@/lib/site-data";

const eventTypes = [
  "Corporate event",
  "Brand activation",
  "Birthday",
  "Wedding",
  "Private workshop",
  "DIY kit order",
  "Other",
];

const ageGroups = ["Kids", "Teens", "Adults", "Mixed age group"];

export function InquiryForm({ initialService = "" }) {
  const services = useMemo(
    () => featuredExperiences.map((item) => item.title).concat(serviceCategories.map((item) => item.title)),
    []
  );

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventType: "",
    ageGroup: "",
    people: "",
    location: "",
    service: "",
    notes: "",
  });

  useEffect(() => {
    const resolvedService = initialService
      ? featuredExperiences.find((item) => item.slug === initialService)?.title ?? initialService
      : "";

    setFormData((current) => ({ ...current, service: current.service || resolvedService }));
  }, [initialService]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const whatsappUrl = buildWhatsAppLink(
    [
      "Hi Muskaan, I would like to inquire about a Musklaay experience.",
      `Name: ${formData.name || "-"}`,
      `Phone: ${formData.phone || "-"}`,
      `Event type: ${formData.eventType || "-"}`,
      `Age group: ${formData.ageGroup || "-"}`,
      `Number of people: ${formData.people || "-"}`,
      `Location: ${formData.location || "-"}`,
      `Service: ${formData.service || "-"}`,
      `Notes: ${formData.notes || "-"}`,
    ].join("\n")
  );

  return (
    <form className="card-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field-shell">
          <span>Name</span>
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Your name" />
        </label>
        <label className="field-shell">
          <span>Phone number</span>
          <input name="phone" value={formData.phone} onChange={handleChange} placeholder="+91" />
        </label>
        <label className="field-shell">
          <span>Event type</span>
          <select name="eventType" value={formData.eventType} onChange={handleChange}>
            <option value="">Select event type</option>
            {eventTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="field-shell">
          <span>Age group</span>
          <select name="ageGroup" value={formData.ageGroup} onChange={handleChange}>
            <option value="">Select age group</option>
            {ageGroups.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="field-shell">
          <span>Number of people</span>
          <input name="people" value={formData.people} onChange={handleChange} placeholder="Approx. guest count" />
        </label>
        <label className="field-shell">
          <span>Location</span>
          <input name="location" value={formData.location} onChange={handleChange} placeholder="City / venue" />
        </label>
        <label className="field-shell sm:col-span-2">
          <span>Service</span>
          <select name="service" value={formData.service} onChange={handleChange}>
            <option value="">Select a service</option>
            {services.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="field-shell sm:col-span-2">
          <span>Optional message / notes</span>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={5}
            placeholder="Tell us about the mood, audience, or what you want the experience to feel like."
          />
        </label>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button-primary">
          Send on WhatsApp
        </a>
        <button type="button" className="button-secondary">
          Save for CRM later
        </button>
      </div>
    </form>
  );
}
