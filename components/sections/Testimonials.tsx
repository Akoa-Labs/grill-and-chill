import { testimonials } from "@/lib/data";

const avatarColors = [
  "bg-ember-100 text-ember-700",
  "bg-blue-50 text-blue-700",
  "bg-teal-50 text-teal-700",
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-cream">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-ember-500 text-xs font-semibold tracking-widest uppercase mb-3">
            What People Say
          </p>
          <h2 className="heading-display text-4xl lg:text-5xl text-charcoal-900 text-balance">
            Loved by our guests
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-7 flex flex-col gap-5 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <svg key={j} width="16" height="16" viewBox="0 0 16 16" fill="#E8873A">
                    <path d="M8 1.5L9.8 6H14.5L10.6 8.8L12.1 13.5L8 10.7L3.9 13.5L5.4 8.8L1.5 6H6.2L8 1.5Z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-charcoal-900 leading-relaxed text-sm flex-1">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${avatarColors[i % avatarColors.length]}`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-sm text-charcoal-900">{t.name}</p>
                  <p className="text-stone text-xs">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
