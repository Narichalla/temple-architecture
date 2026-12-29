
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Frontend preview only. Backend integration is pending.
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="bg-[#202224] py-24 text-[#D5D5D2] md:py-32"
    >
      <div className="site-container">

        {/* Section Heading */}
        <div className="mb-16 max-w-3xl">
          <span className="text-xs tracking-[0.3em] text-[#A8AAAD]">
            GET IN TOUCH
          </span>

          <h2 className="mt-6 font-heading text-4xl leading-tight md:text-6xl">
            Let's Create
            <br />
            <span className="text-[#A8AAAD]">
              Something Timeless.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-8 text-[#D5D5D2]/65 md:text-base">
            Whether you are planning a new temple, exploring
            architectural possibilities or seeking traditional
            stone craftsmanship, we would be happy to hear
            about your vision.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid gap-16 md:grid-cols-2 md:gap-20">

          {/* Left: Contact Options */}
          <div>
            <h3 className="font-heading text-3xl md:text-4xl">
              Start a Conversation
            </h3>

            <p className="mt-5 max-w-md text-sm leading-8 text-[#D5D5D2]/60">
              Connect with us directly or schedule a consultation
              to discuss your architectural requirements.
            </p>

            <div className="mt-12 space-y-8">

              {/* Phone */}
              <a
                href="tel:+910000000000"
                className="group block border-t border-white/10 pt-6"
              >
                <span className="text-[10px] tracking-[0.25em] text-[#A8AAAD]">
                  01 / PHONE
                </span>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg transition-colors group-hover:text-[#A8AAAD]">
                    Call Us Directly
                  </span>
                  <span className="text-[#A8AAAD]">↗</span>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-t border-white/10 pt-6"
              >
                <span className="text-[10px] tracking-[0.25em] text-[#A8AAAD]">
                  02 / WHATSAPP
                </span>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg transition-colors group-hover:text-[#A8AAAD]">
                    Message Us
                  </span>
                  <span className="text-[#A8AAAD]">↗</span>
                </div>
              </a>

              {/* Booking */}
              <Link
                href="/booking"
                className="group block border-t border-white/10 pt-6"
              >
                <span className="text-[10px] tracking-[0.25em] text-[#A8AAAD]">
                  03 / CONSULTATION
                </span>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg transition-colors group-hover:text-[#A8AAAD]">
                    Book a Consultation
                  </span>
                  <span className="text-[#A8AAAD]">↗</span>
                </div>
              </Link>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="border border-white/10 bg-[#171819] p-6 md:p-10">

            <span className="text-xs tracking-[0.25em] text-[#A8AAAD]">
              PROJECT ENQUIRY
            </span>

            <h3 className="mt-5 font-heading text-3xl md:text-4xl">
              Tell Us About Your Project.
            </h3>

            {submitted ? (
              <div
                role="status"
                className="mt-10 border border-[#A8AAAD]/30 p-6"
              >
                <p className="text-lg text-[#D5D5D2]">
                  Thank you for your enquiry.
                </p>
                <p className="mt-3 text-sm leading-7 text-[#D5D5D2]/60">
                  This is currently a frontend preview. Your
                  enquiry has not been sent to a server.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs tracking-widest text-[#A8AAAD] hover:text-[#D5D5D2]"
                >
                  SUBMIT ANOTHER ENQUIRY →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-9 space-y-7">

                {/* Name */}
                <div>
                  <label className="mb-3 block text-[10px] tracking-[0.2em] text-[#A8AAAD]">
                    FULL NAME *
                  </label>
                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-white/25 focus:border-[#A8AAAD]"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-3 block text-[10px] tracking-[0.2em] text-[#A8AAAD]">
                    MOBILE NUMBER *
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    placeholder="Enter your mobile number"
                    className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-white/25 focus:border-[#A8AAAD]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-3 block text-[10px] tracking-[0.2em] text-[#A8AAAD]">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-white/25 focus:border-[#A8AAAD]"
                  />
                </div>

                {/* Project Type */}
                <div>
                  <label className="mb-3 block text-[10px] tracking-[0.2em] text-[#A8AAAD]">
                    PROJECT TYPE *
                  </label>

                  <select
                    required
                    name="projectType"
                    defaultValue=""
                    className="w-full border-b border-white/20 bg-[#171819] py-3 text-sm text-[#D5D5D2] outline-none focus:border-[#A8AAAD]"
                  >
                    <option value="" disabled>
                      Select project type
                    </option>
                    <option value="Temple Architecture">
                      Temple Architecture
                    </option>
                    <option value="Temple Renovation">
                      Temple Renovation
                    </option>
                    <option value="Stone Carving">
                      Stone Carving
                    </option>
                    <option value="Architectural Consultation">
                      Architectural Consultation
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="mb-3 block text-[10px] tracking-[0.2em] text-[#A8AAAD]">
                    PROJECT DETAILS *
                  </label>

                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="Tell us about your project and requirements..."
                    className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-sm leading-7 outline-none transition-colors placeholder:text-white/25 focus:border-[#A8AAAD]"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full border border-[#A8AAAD] bg-[#A8AAAD] px-6 py-4 text-xs font-semibold tracking-[0.2em] text-[#171819] transition-all duration-300 hover:bg-transparent hover:text-[#D5D5D2]"
                >
                  SEND ENQUIRY →
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
