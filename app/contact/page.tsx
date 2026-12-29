
"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // UI preview only. Connect your backend or email service to submit enquiries.
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden bg-[#141414] px-5 pb-20 pt-32 text-[#F1F1EF] sm:px-8 md:pt-36"
    >
      <div className="mx-auto w-full max-w-[760px]">

        {/* Heading */}
        <div className="mb-10 text-center md:mb-12">
          <h2 className="font-heading text-4xl font-semibold tracking-tight text-[#F2F2F0] sm:text-5xl md:text-6xl">
            Contact
          </h2>

          <p className="mx-auto mt-7 max-w-[520px] text-sm leading-7 text-[#929292] sm:text-base">
            Tell us about your project, your timeline, and where you're located.
            <br className="hidden sm:block" />
            We would love to hear about your architectural vision.
          </p>

          {/* Email */}
          <a
            href="mailto:your-email@example.com"
            className="mt-5 inline-block text-base font-semibold text-[#E5E5E3] transition-colors duration-300 hover:text-[#A8AAAD] sm:text-lg"
          >
            your-email@example.com
          </a>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto w-full max-w-[465px]"
        >
          {/* Name and Email */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
            <input
              type="text"
              name="name"
              placeholder="Name..."
              required
              className="contact-input"
            />

            <input
              type="email"
              name="email"
              placeholder="Email..."
              required
              className="contact-input"
            />

            {/* Company and Budget */}
            <input
              type="text"
              name="company"
              placeholder="Company..."
              className="contact-input"
            />

            <select
              name="budget"
              required
              defaultValue=""
              className="contact-input cursor-pointer"
            >
              <option value="" disabled>
                Budget...
              </option>
              <option value="Below ₹5 Lakhs">Below ₹5 Lakhs</option>
              <option value="₹5–10 Lakhs">₹5–10 Lakhs</option>
              <option value="₹10–25 Lakhs">₹10–25 Lakhs</option>
              <option value="₹25–50 Lakhs">₹25–50 Lakhs</option>
              <option value="Above ₹50 Lakhs">Above ₹50 Lakhs</option>
              <option value="Not decided">Not decided</option>
            </select>
          </div>

          {/* Message */}
          <textarea
            name="message"
            placeholder="Your Message..."
            required
            rows={5}
            className="contact-input mt-3.5 min-h-[125px] resize-y py-4 sm:mt-3.5"
          />

          {/* Submit */}
          <div className="mt-5 flex justify-center">
            <button
              type="submit"
              className="min-w-[116px] bg-[#292929] px-8 py-3.5 text-sm font-semibold text-[#E8E8E6] transition-all duration-300 hover:bg-[#A8AAAD] hover:text-[#141414]"
            >
              Submit
            </button>
          </div>

          {submitted && (
            <p className="mt-5 text-center text-sm text-[#A8AAAD]">
              This form is currently a UI preview. No enquiry has been sent.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
