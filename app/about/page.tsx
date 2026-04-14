import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { teamMembers } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind Grill & Chill — live-fire cooking, Brooklyn roots, and a team that loves what they do.",
};

const values = [
  {
    icon: (
      <path
        d="M8 2C8 2 4 5 4 9C4 11.2 5.8 13 8 13C10.2 13 12 11.2 12 9C12 5 8 2 8 2Z"
        fill="currentColor"
      />
    ),
    title: "Fire-first cooking",
    body: "We don't take shortcuts. Every protein passes over live flame — it's the only way to get that depth of flavour.",
  },
  {
    icon: (
      <path
        d="M8 2C9.5 4 12 5.5 12 8C12 10.2 10.2 12 8 12C5.8 12 4 10.2 4 8C4 5.5 6.5 4 8 2ZM6 8.5C6.5 9.5 7 10 8 10"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
    ),
    title: "Local sourcing",
    body: "Our produce comes from farms within 150 miles. Our beef is dry-aged in-house. We know exactly where every ingredient comes from.",
  },
  {
    icon: (
      <>
        <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.3" fill="none"/>
        <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.3" fill="none"/>
        <path d="M8.5 7.5L7.5 8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </>
    ),
    title: "No pretension",
    body: "Fine-quality food served in a space where you can relax, be loud, and come as you are. That's what we believe dining should feel like.",
  },
  {
    icon: (
      <path
        d="M8 3L9.5 6.5L13 7L10.5 9.5L11 13L8 11.5L5 13L5.5 9.5L3 7L6.5 6.5L8 3Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    title: "Consistency",
    body: "The Ember Ribs you had on your first visit should be identical to the ones you order on your tenth. We hold ourselves to that standard every service.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="relative overflow-hidden bg-charcoal-900 pt-32 pb-0 lg:pt-40">
        <div className="section-container pb-16 lg:pb-20">
          <div className="max-w-2xl">
            <p className="text-ember-400 text-xs font-semibold tracking-widest uppercase mb-4">
              Who We Are
            </p>
            <h1 className="heading-display text-white text-5xl lg:text-6xl mb-6 text-balance">
              Built around the fire
            </h1>
            <p className="text-white/55 text-lg leading-relaxed">
              Grill &amp; Chill opened in Brooklyn in 2018 with one mission: serve
              the best live-fire food in the borough, in a room where everyone
              feels at home.
            </p>
          </div>
        </div>

        {/* Full-width hero image beneath the header text */}
        <div className="relative h-72 sm:h-96 lg:h-[480px] w-full">
          <Image
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1600&q=85"
            alt="Grill & Chill open kitchen with fire"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 to-transparent" />
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: story copy */}
            <div>
              <p className="text-ember-500 text-xs font-semibold tracking-widest uppercase mb-4">
                Our Story
              </p>
              <h2 className="heading-display text-4xl lg:text-5xl text-charcoal-900 mb-8 text-balance">
                From a backyard grill to Brooklyn&apos;s favourite table
              </h2>
              <div className="space-y-5 text-stone leading-relaxed">
                <p>
                  It started in Carlos Reyes&apos; backyard in Bushwick, 2015. Every
                  weekend, neighbours would show up for his slow-smoked ribs and
                  hand-ground burger patties. By Sunday evening, the cooler was
                  empty and people were already asking about next weekend.
                </p>
                <p>
                  Three years of pop-ups, a lease on a corner spot in Brooklyn
                  Heights, and a complete renovation of a 1960s diner later —
                  Grill &amp; Chill opened its doors in April 2018. The first night
                  sold out. The second and third too.
                </p>
                <p>
                  Today we seat 80 guests, run a full bar programme, and still
                  use the same ember-glaze recipe Carlos perfected in that
                  backyard. The scale changed. The obsession with quality
                  didn&apos;t.
                </p>
              </div>
            </div>

            {/* Right: stacked images */}
            <div className="flex flex-col gap-5 lg:pt-14">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=900&q=80"
                  alt="Chef at the grill"
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="relative rounded-2xl overflow-hidden aspect-square">
                  <Image
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80"
                    alt="Restaurant dining room"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-square">
                  <Image
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80"
                    alt="Freshly prepared dish"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="section-padding bg-cream">
        <div className="section-container">
          <div className="text-center mb-14">
            <p className="text-ember-500 text-xs font-semibold tracking-widest uppercase mb-3">
              What Drives Us
            </p>
            <h2 className="heading-display text-4xl lg:text-5xl text-charcoal-900 text-balance">
              Our principles
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ title, body, icon }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-7 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-ember-50 flex items-center justify-center text-ember-500 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    {icon}
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-charcoal-900 text-lg mb-2">
                    {title}
                  </h3>
                  <p className="text-stone text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="mb-14">
            <p className="text-ember-500 text-xs font-semibold tracking-widest uppercase mb-3">
              The People
            </p>
            <h2 className="heading-display text-4xl lg:text-5xl text-charcoal-900 text-balance">
              Meet the team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {teamMembers.map((member) => (
              <div key={member.id} className="group">
                {/* Photo */}
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] mb-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  {/* Subtle bottom tint */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/30 to-transparent" />
                </div>

                {/* Info */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display font-bold text-xl text-charcoal-900">
                      {member.name}
                    </h3>
                    <span className="flex-shrink-0 w-2 h-2 rounded-full bg-ember-400 mt-2.5" />
                  </div>
                  <p className="text-ember-500 text-xs font-semibold tracking-wide uppercase mb-3">
                    {member.role}
                  </p>
                  <p className="text-stone text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="bg-cream border-t border-gray-200 py-16 lg:py-20">
        <div className="section-container text-center">
          <h2 className="heading-display text-3xl lg:text-4xl text-charcoal-900 mb-4 text-balance">
            Come experience it for yourself
          </h2>
          <p className="text-stone max-w-md mx-auto mb-8 leading-relaxed">
            The best way to understand what we&apos;re about is to pull up a chair,
            order the ribs, and let the evening take care of itself.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-ember-500 hover:bg-ember-600 text-white font-medium px-8 py-4 rounded-full transition-all duration-200 text-sm tracking-wide shadow-sm hover:shadow-md"
            >
              Reserve a Table
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 border-2 border-charcoal-900 text-charcoal-900 hover:bg-charcoal-900 hover:text-white font-medium px-8 py-4 rounded-full transition-all duration-200 text-sm tracking-wide"
            >
              Browse the Menu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
