import Image from "next/image";
import Link from "next/link";

export default function ReservationCTA() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1600&q=80"
          alt="Grill flames in restaurant kitchen"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal-900/85" />
        <div className="absolute inset-0 bg-ember-600/15" />
      </div>

      <div className="relative z-10 section-container section-padding text-center">
        <p className="text-ember-400 text-xs font-semibold tracking-widest uppercase mb-4">
          Book Your Spot
        </p>
        <h2 className="heading-display text-white text-4xl sm:text-5xl lg:text-6xl mb-6 text-balance">
          Ready for a night you&apos;ll remember?
        </h2>
        <p className="text-white/60 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Reserve your table today — walk-ins welcome, but we recommend booking ahead,
          especially on weekends.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-ember-500 hover:bg-ember-400 text-white font-medium px-9 py-4 rounded-full transition-all duration-200 shadow-lg hover:shadow-ember-500/30 hover:shadow-xl text-sm tracking-wide"
          >
            Reserve a Table
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <a
            href="tel:+12125550180"
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium px-9 py-4 rounded-full border border-white/20 hover:border-white/40 transition-all duration-200 text-sm tracking-wide"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 3.5C2 3.5 3.5 2 5 2C6 4 6.5 5.5 6.5 5.5C6.5 6 5.5 6.5 5.5 7.5C6.5 9 8.5 11 9.5 11.5C10.5 11.5 11 10.5 11.5 10.5C11.5 10.5 13 11 14 12C14 13.5 12.5 15 12.5 15C12.5 15 8 14.5 4.5 11C1 7.5 2 3.5 2 3.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
