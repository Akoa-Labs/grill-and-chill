"use client";

import { useState } from "react";

type FormState = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  message: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "",
  message: "",
};

const timeSlots = [
  "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
  "14:00", "18:00", "18:30", "19:00", "19:30", "20:00",
  "20:30", "21:00", "21:30",
];

const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8+"];

export default function ReservationForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<Status>("idle");

  const set = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate network request
    await new Promise((res) => setTimeout(res, 1400));
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-6">
        <div className="w-16 h-16 rounded-full bg-ember-100 flex items-center justify-center mb-6">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path
              d="M6 14L11 19L22 8"
              stroke="#E8873A"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="font-display font-bold text-2xl text-charcoal-900 mb-3">
          Reservation received
        </h3>
        <p className="text-stone leading-relaxed max-w-sm mb-8">
          Thanks, <span className="font-medium text-charcoal-900">{form.name}</span>. We&apos;ll
          confirm your table by phone or email within the hour.
        </p>
        <button
          onClick={() => { setForm(initialForm); setStatus("idle"); }}
          className="text-sm font-medium text-ember-500 hover:text-ember-600 underline underline-offset-4 transition-colors duration-200"
        >
          Make another reservation
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-charcoal-900 uppercase tracking-wide mb-2">
            Full Name <span className="text-ember-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Jane Smith"
            value={form.name}
            onChange={set("name")}
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-charcoal-900 text-sm placeholder:text-gray-400 focus:outline-none focus:border-ember-400 focus:ring-2 focus:ring-ember-400/20 transition-all duration-200"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-charcoal-900 uppercase tracking-wide mb-2">
            Phone <span className="text-ember-500">*</span>
          </label>
          <input
            type="tel"
            required
            placeholder="+1 (212) 000-0000"
            value={form.phone}
            onChange={set("phone")}
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-charcoal-900 text-sm placeholder:text-gray-400 focus:outline-none focus:border-ember-400 focus:ring-2 focus:ring-ember-400/20 transition-all duration-200"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs font-semibold text-charcoal-900 uppercase tracking-wide mb-2">
          Email Address <span className="text-ember-500">*</span>
        </label>
        <input
          type="email"
          required
          placeholder="jane@example.com"
          value={form.email}
          onChange={set("email")}
          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-charcoal-900 text-sm placeholder:text-gray-400 focus:outline-none focus:border-ember-400 focus:ring-2 focus:ring-ember-400/20 transition-all duration-200"
        />
      </div>

      {/* Date + Time + Guests */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label className="block text-xs font-semibold text-charcoal-900 uppercase tracking-wide mb-2">
            Date <span className="text-ember-500">*</span>
          </label>
          <input
            type="date"
            required
            value={form.date}
            onChange={set("date")}
            min={new Date().toISOString().split("T")[0]}
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-charcoal-900 text-sm focus:outline-none focus:border-ember-400 focus:ring-2 focus:ring-ember-400/20 transition-all duration-200"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-charcoal-900 uppercase tracking-wide mb-2">
            Time <span className="text-ember-500">*</span>
          </label>
          <select
            required
            value={form.time}
            onChange={set("time")}
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-charcoal-900 text-sm focus:outline-none focus:border-ember-400 focus:ring-2 focus:ring-ember-400/20 transition-all duration-200 appearance-none cursor-pointer"
          >
            <option value="" disabled>Select…</option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-charcoal-900 uppercase tracking-wide mb-2">
            Guests <span className="text-ember-500">*</span>
          </label>
          <select
            required
            value={form.guests}
            onChange={set("guests")}
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-charcoal-900 text-sm focus:outline-none focus:border-ember-400 focus:ring-2 focus:ring-ember-400/20 transition-all duration-200 appearance-none cursor-pointer"
          >
            <option value="" disabled>Select…</option>
            {guestOptions.map((g) => (
              <option key={g} value={g}>{g} {g === "1" ? "guest" : "guests"}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-semibold text-charcoal-900 uppercase tracking-wide mb-2">
          Special Requests
          <span className="ml-1 font-normal normal-case text-stone">(optional)</span>
        </label>
        <textarea
          rows={4}
          placeholder="Dietary requirements, celebrations, accessibility needs…"
          value={form.message}
          onChange={set("message")}
          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-charcoal-900 text-sm placeholder:text-gray-400 focus:outline-none focus:border-ember-400 focus:ring-2 focus:ring-ember-400/20 transition-all duration-200 resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full flex items-center justify-center gap-2 bg-ember-500 hover:bg-ember-600 disabled:bg-ember-300 text-white font-medium py-4 rounded-xl transition-all duration-200 text-sm tracking-wide shadow-sm hover:shadow-md disabled:cursor-not-allowed"
      >
        {status === "submitting" ? (
          <>
            <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
              <path d="M14 8C14 4.69 11.31 2 8 2" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Sending…
          </>
        ) : (
          <>
            Confirm Reservation
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </>
        )}
      </button>

      <p className="text-center text-xs text-stone">
        Walk-ins are always welcome. For groups of 9+, please{" "}
        <a href="tel:+12125550180" className="text-ember-500 hover:underline">
          call us directly
        </a>
        .
      </p>
    </form>
  );
}
