
"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";

const slots = [
  "10:00 AM",
  "11:30 AM",
  "12:30 PM",
  "02:00 PM",
  "03:30 PM",
  "04:30 PM",
];

export default function BookingPage() {
  const [service, setService] = useState("Temple Architecture Consultation");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [today, setToday] = useState("");

useEffect(() => {
  setToday(new Date().toLocaleDateString("en-CA"));
}, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      `Your selected consultation is ${service}, on ${date} at ${time}. This is a UI preview; your booking has not been submitted or confirmed.`
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#171819] pt-20 text-[#D5D5D2]">
        <section className="site-container py-24 md:py-32">
          <span className="text-xs tracking-[0.3em] text-[#A8AAAD]">
            CONSULTATION BOOKING
          </span>

          <h1 className="mt-6 font-heading text-5xl leading-tight md:text-7xl">
            Book a
            <br />
            <span className="text-[#A8AAAD]">
              Consultation.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-[#D5D5D2]/65">
            Choose a suitable date and time to discuss your
            temple architecture project with us.
          </p>
        </section>

        <section className="site-container grid gap-14 pb-28 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-heading text-3xl">
              Plan Your Discussion
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#D5D5D2]/60">
              Share your initial requirements and select a
              preferred consultation slot.
            </p>

            <div className="mt-10 border-t border-white/10 pt-6">
              <span className="text-xs tracking-widest text-[#A8AAAD]">
                CONSULTATION
              </span>
              <p className="mt-3 text-sm leading-7">
                Discuss temple design, architectural planning,
                stone craftsmanship and project requirements.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="border border-white/10 p-6 md:p-9"
          >
            <h2 className="font-heading text-3xl">
              Choose Your Slot
            </h2>

            <div className="mt-8 space-y-7">
              <div>
                <label className="mb-3 block text-xs tracking-wider text-[#A8AAAD]">
                  SELECT SERVICE
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full border border-white/15 bg-[#202224] p-4 text-sm outline-none focus:border-[#A8AAAD]"
                >
                  <option>Temple Architecture Consultation</option>
                  <option>Architectural Design Discussion</option>
                  <option>Stone Carving Consultation</option>
                  <option>Project Enquiry</option>
                </select>
              </div>

              <div>
                <label className="mb-3 block text-xs tracking-wider text-[#A8AAAD]">
                  SELECT DATE
                </label>
                <input
                  required
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setTime("");
                  }}
                  className="w-full border border-white/15 bg-[#202224] p-4 text-sm text-[#D5D5D2] outline-none focus:border-[#A8AAAD]"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs tracking-wider text-[#A8AAAD]">
                  AVAILABLE PREFERRED TIMES
                </label>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`border px-3 py-4 text-xs transition ${
                        time === slot
                          ? "border-[#A8AAAD] bg-[#A8AAAD] text-[#171819]"
                          : "border-white/15 text-[#D5D5D2]/70 hover:border-[#A8AAAD]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs tracking-wider text-[#A8AAAD]">
                  YOUR NAME
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none placeholder:text-white/30 focus:border-[#A8AAAD]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs tracking-wider text-[#A8AAAD]">
                  MOBILE NUMBER
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your mobile number"
                  className="w-full border-b border-white/20 bg-transparent py-3 text-sm outline-none placeholder:text-white/30 focus:border-[#A8AAAD]"
                />
              </div>

              <button
                type="submit"
                disabled={!date || !time}
                className="w-full bg-[#A8AAAD] px-6 py-4 text-xs font-semibold tracking-widest text-[#171819] transition hover:bg-[#D5D5D2] disabled:cursor-not-allowed disabled:opacity-40"
              >
                REQUEST BOOKING →
              </button>

              {message && (
                <p role="status" className="border border-white/10 p-4 text-sm leading-7 text-[#A8AAAD]">
                  {message}
                </p>
              )}
            </div>
          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}
