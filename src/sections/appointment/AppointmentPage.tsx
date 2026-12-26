"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";

const services = [
  "Bridal Couture Consultation",
  "Western Wedding Gown",
  "Bespoke Design Consultation",
  "Occasion Wear Consultation",
  "Private Fitting",
];

const timeSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

const inputClass = `
  min-h-[48px] w-full
  border border-[#C4A579]/50
  bg-transparent px-4 py-3
  text-sm text-[#49121F]
  outline-none
  transition-colors
  placeholder:text-black/35
  focus:border-[#49121F]
`;

const labelClass = `
  mb-2 block text-xs
  font-medium text-[#49121F]
`;

export default function AppointmentPage() {
  const [form, setForm] = useState(initialForm);
  const [review, setReview] = useState(false);

  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  function update(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setReview(true);
  }

  return (
    <main className="bg-[#FAF9F7]">

      <section className="mx-auto grid max-w-[1920px] lg:grid-cols-[44%_56%]">

        {/* Boutique photograph */}

        <div className="relative isolate flex min-h-[380px] items-end overflow-hidden bg-[#0C2119] lg:min-h-[760px]">

          <Image
            src="/images/custom-design/consultation/private-consultation.webp"
            alt="VELORA private consultation studio"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 44vw"
            className="-z-20 object-cover object-center"
          />

          <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#0C2119] via-[#0C2119]/30 to-transparent" />

          <div className="pointer-events-none absolute inset-5 border border-[#C4A579]/50" />

          <div className="relative w-full px-9 pb-12 pt-28 text-[#EDE5D9] sm:px-14 lg:px-[10%]">

            <div className="mb-6 h-px w-16 bg-[#C4A579]" />

            <h2 className="font-display text-[clamp(3rem,4.5vw,5rem)] leading-none">
              An Experience
              Exclusively Yours
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#EDE5D9]/80">
              Explore our collections, discover exquisite
              textiles and begin your personalized
              couture journey with VELORA.
            </p>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#C4A579]/40 pt-5 text-xs text-[#C4A579]">
              <span>Private Consultation</span>
              <span>Personalized Styling</span>
              <span>Bespoke Couture</span>
            </div>

          </div>
        </div>

        {/* Appointment form */}

        <div className="flex items-center px-6 py-12 sm:px-12 lg:px-[11%] lg:py-14">

          <div className="mx-auto w-full max-w-[650px]">

            <div className="mb-7 h-px w-16 bg-[#C4A579]" />

            <h1 className="font-display text-[clamp(3rem,4.5vw,5rem)] leading-none text-[#49121F]">
              Book Your Appointment
            </h1>

            <p className="mb-8 mt-4 text-sm leading-relaxed text-[#101410]/65">
              Tell us a little about yourself and your
              preferred consultation experience.
            </p>

            {!review ? (

              <form
                onSubmit={handleSubmit}
                className="grid gap-x-5 gap-y-5 sm:grid-cols-2"
              >

                <div>
                  <label htmlFor="name" className={labelClass}>
                    Full Name *
                  </label>

                  <input
                    id="name"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) =>
                      update("name", e.target.value)
                    }
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone Number *
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    minLength={7}
                    value={form.phone}
                    onChange={(e) =>
                      update("phone", e.target.value)
                    }
                    placeholder="+91"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="email" className={labelClass}>
                    Email Address *
                  </label>

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      update("email", e.target.value)
                    }
                    placeholder="Your email address"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="service" className={labelClass}>
                    Consultation Type *
                  </label>

                  <select
                    id="service"
                    required
                    value={form.service}
                    onChange={(e) =>
                      update("service", e.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">
                      Select your consultation
                    </option>

                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="date" className={labelClass}>
                    Preferred Date *
                  </label>

                  <input
                    id="date"
                    type="date"
                    min={today}
                    required
                    value={form.date}
                    onChange={(e) =>
                      update("date", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="time" className={labelClass}>
                    Preferred Time *
                  </label>

                  <select
                    id="time"
                    required
                    value={form.time}
                    onChange={(e) =>
                      update("time", e.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">Select time</option>

                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelClass}>
                    Tell Us About Your Vision
                  </label>

                  <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      update("message", e.target.value)
                    }
                    placeholder="Your occasion, preferred style or inspiration..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  className="group relative min-h-[54px] cursor-pointer overflow-hidden border border-[#49121F] bg-[#49121F] px-6 py-4 text-xs uppercase tracking-widest text-[#EDE5D9] transition-colors hover:bg-[#300C15] sm:col-span-2"
                >
                  Review Appointment
                </button>

                <p className="text-center text-xs leading-relaxed text-black/50 sm:col-span-2">
                  Preferred dates and times are illustrative.
                  This is a demonstration appointment form.
                </p>

              </form>

            ) : (

              /* Appointment preview */

              <div
                aria-live="polite"
                className="border border-[#C4A579]/50 p-6 sm:p-8"
              >

                <h2 className="font-display text-4xl text-[#49121F]">
                  Your Consultation
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-black/60">
                  Thank you, {form.name}. Please review
                  your appointment preferences.
                </p>

                <dl className="mt-6">

                  {[
                    ["Name", form.name],
                    ["Email", form.email],
                    ["Phone", form.phone],
                    ["Consultation", form.service],
                    ["Preferred Date", form.date],
                    ["Preferred Time", form.time],
                    ["Additional Details", form.message || "None"],
                  ].map(([label, value]) => (

                    <div
                      key={label}
                      className="flex flex-wrap justify-between gap-2 border-b border-[#C4A579]/30 py-4 text-sm"
                    >
                      <dt className="text-black/55">
                        {label}
                      </dt>

                      <dd className="max-w-full break-words font-medium text-[#49121F]">
                        {value}
                      </dd>
                    </div>

                  ))}

                </dl>

                <p className="mt-6 text-xs leading-relaxed text-black/55">
                  This is an appointment preview only.
                  No booking has been submitted or confirmed.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">

                  <button
                    type="button"
                    onClick={() => setReview(false)}
                    className="cursor-pointer border border-[#49121F] px-5 py-4 text-xs uppercase tracking-wider text-[#49121F]"
                  >
                    Edit Details
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setForm(initialForm);
                      setReview(false);
                    }}
                    className="cursor-pointer bg-[#49121F] px-5 py-4 text-xs uppercase tracking-wider text-white"
                  >
                    Start Again
                  </button>

                </div>
              </div>

            )}

          </div>
        </div>
      </section>
    </main>
  );
}