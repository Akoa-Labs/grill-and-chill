import type { Metadata } from "next";
import ReservationForm from "@/components/ui/ReservationForm";
import MapEmbed from "@/components/ui/MapEmbed";

export const metadata: Metadata = {
  title: "Contact & Reservations",
  description:
    "Reserve your table at Grill & Chill in Brooklyn. Call us, fill out our reservation form, or just walk in.",
};

const hours = [
  { day: "Monday – Thursday", time: "11:00 – 22:00", note: "" },
  { day: "Friday – Saturday", time: "11:00 – 23:30", note: "Last seating 22:45" },
  { day: "Sunday", time: "12:00 – 21:00", note: "Last seating 20:15" },
];

const infoItems = [
  {
    label: "Address",
    content: "42 Ember Street, Brooklyn, NY 11201",
    href: "https://maps.google.com/?q=42+Ember+Street+Brooklyn+NY",
    icon: (
      <path
        d="M8 2C5.8 2 4 3.8 4 6C4 9 8 14 8 14C8 14 12 9 12 6C12 3.8 10.2 2 8 2ZM8 8C6.9 8 6 7.1 6 6C6 4.9 6.9 4 8 4C9.1 4 10 4.9 10 6C10 7.1 9.1 8 8 8Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: "Phone",
    content: "+1 (212) 555-0180",
    href: "tel:+12125550180",
    icon: (
      <path
        d="M2 3.5C2 3.5 3.5 2 5 2C6 4 6.5 5.5 6.5 5.5C6.5 6 5.5 6.5 5.5 7.5C6.5 9 8.5 11 9.5 11.5C10.5 11.5 11 10.5 11.5 10.5C11.5 10.5 13 11 14 12C14 13.5 12.5 15 12.5 15C12.5 15 8 14.5 4.5 11C1 7.5 2 3.5 2 3.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    label: "Email",
    content: "hello@grillandchill.com",
    href: "mailto:hello@grillandchill.com",
    icon: (
      <>
        <rect x="2" y="4" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2" fill="none"/>
        <path d="M2 5.5L8 9.5L14 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      </>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="bg-charcoal-900 pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="section-container">
          <div className="max-w-2xl">
            <p className="text-ember-400 text-xs font-semibold tracking-widest uppercase mb-4">
              Come Visit Us
            </p>
            <h1 className="heading-display text-white text-5xl lg:text-6xl mb-5 text-balance">
              Reserve your table
            </h1>
            <p className="text-white/55 text-lg leading-relaxed">
              Book a table online, give us a call, or simply walk in. We&apos;re
              ready when you are.
            </p>
          </div>
        </div>
      </section>

      {/* Ember accent bar */}
      <div className="h-3 bg-ember-500" />

      {/* ── MAIN CONTENT ── */}
      <section className="section-padding bg-cream">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">

            {/* ── LEFT: Form ── */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-7 sm:p-10 shadow-sm">
                <div className="mb-8">
                  <h2 className="heading-display text-2xl lg:text-3xl text-charcoal-900 mb-2">
                    Make a reservation
                  </h2>
                  <p className="text-stone text-sm leading-relaxed">
                    Fill in the form below and we&apos;ll confirm your booking
                    within the hour.
                  </p>
                </div>
                <ReservationForm />
              </div>
            </div>

            {/* ── RIGHT: Info sidebar ── */}
            <div className="lg:col-span-2 flex flex-col gap-6 lg:sticky lg:top-28">

              {/* Contact details */}
              <div className="bg-white rounded-2xl p-7 shadow-sm">
                <h3 className="font-display font-bold text-lg text-charcoal-900 mb-5">
                  Get in touch
                </h3>
                <div className="space-y-4">
                  {infoItems.map(({ label, content, href, icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("https") ? "_blank" : undefined}
                      rel={href.startsWith("https") ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-9 h-9 rounded-xl bg-ember-50 flex items-center justify-center text-ember-500 flex-shrink-0 group-hover:bg-ember-100 transition-colors duration-200">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          {icon}
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-stone mb-0.5">
                          {label}
                        </p>
                        <p className="text-sm text-charcoal-900 group-hover:text-ember-500 transition-colors duration-200">
                          {content}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Opening hours */}
              <div className="bg-white rounded-2xl p-7 shadow-sm">
                <h3 className="font-display font-bold text-lg text-charcoal-900 mb-5">
                  Opening hours
                </h3>
                <div className="space-y-4">
                  {hours.map(({ day, time, note }) => (
                    <div
                      key={day}
                      className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-charcoal-900">{day}</p>
                        {note && (
                          <p className="text-xs text-stone mt-0.5">{note}</p>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-ember-500 flex-shrink-0">
                        {time}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Live indicator */}
                <div className="mt-5 pt-5 border-t border-gray-100 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-stone">
                    Kitchen open now — last orders 30 min before close
                  </span>
                </div>
              </div>

              {/* Parking note */}
              <div className="bg-ember-50 rounded-2xl p-5 flex gap-4 items-start">
                <div className="w-8 h-8 rounded-xl bg-ember-100 flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="5.5" stroke="#E8873A" strokeWidth="1.3"/>
                    <path d="M5 4.5H7.5C8.33 4.5 9 5.17 9 6C9 6.83 8.33 7.5 7.5 7.5H5V10" stroke="#E8873A" strokeWidth="1.3" strokeLinecap="round"/>
                    <path d="M5 7.5H8" stroke="#E8873A" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ember-700 mb-1">Parking</p>
                  <p className="text-xs text-ember-600 leading-relaxed">
                    Free street parking available on Ember St after 6pm on weekdays
                    and all day on weekends. Nearest garage: 18 Bridge St (0.2 mi).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <section className="bg-white pb-20 pt-4">
        <div className="section-container">
          <div className="mb-6">
            <h2 className="heading-display text-2xl text-charcoal-900 mb-1">
              Find us
            </h2>
            <p className="text-stone text-sm">42 Ember Street, Brooklyn Heights, NY 11201</p>
          </div>
          <div className="h-72 sm:h-96 w-full">
            <MapEmbed />
          </div>

          {/* Direction chips */}
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              { label: "Subway: A/C to High St (3 min walk)", icon: "M" },
              { label: "Bus: B25/B61 stop on Fulton St", icon: "B" },
              { label: "Citi Bike station: Fulton & Henry", icon: "C" },
            ].map(({ label, icon }) => (
              <div
                key={label}
                className="flex items-center gap-2 bg-cream border border-gray-200 rounded-full px-4 py-2"
              >
                <span className="w-5 h-5 rounded-full bg-charcoal-900 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {icon}
                </span>
                <span className="text-xs text-stone">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
