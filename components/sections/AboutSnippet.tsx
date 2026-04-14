import Image from "next/image";
import Link from "next/link";

const stats = [
  { value: "6+", label: "Years open" },
  { value: "120+", label: "Menu items" },
  { value: "1.2k+", label: "Five-star reviews" },
  { value: "3", label: "Award wins" },
];

export default function AboutSnippet() {
  return (
    <section className="section-padding bg-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image stack */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80"
                alt="Inside Grill & Chill restaurant"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-ember-500 rounded-2xl px-6 py-5 shadow-xl">
              <p className="font-display font-bold text-white text-3xl">Est.</p>
              <p className="font-display font-bold text-white text-4xl leading-none">2018</p>
            </div>
          </div>

          {/* Text content */}
          <div className="lg:pl-4 pt-8 lg:pt-0">
            <p className="text-ember-500 text-xs font-semibold tracking-widest uppercase mb-4">
              Our Story
            </p>
            <h2 className="heading-display text-4xl lg:text-5xl text-charcoal-900 mb-6 text-balance">
              Food made with fire, served with soul
            </h2>
            <p className="text-stone leading-relaxed mb-5">
              Grill &amp; Chill was born from a simple belief: the best meals happen
              around an open flame. Our Head Chef Carlos Reyes spent years
              perfecting the art of live-fire cooking before opening our doors
              in Brooklyn in 2018.
            </p>
            <p className="text-stone leading-relaxed mb-10">
              Every dish is crafted with ingredients sourced from local farms
              and suppliers we trust. We keep things relaxed, unpretentious,
              and focused on what matters — great food and great company.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-10">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <p className="font-display font-bold text-3xl text-charcoal-900 leading-none mb-1">
                    {value}
                  </p>
                  <p className="text-stone text-xs uppercase tracking-wide">{label}</p>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-charcoal-900 border-b-2 border-ember-500 pb-0.5 hover:text-ember-500 transition-colors duration-200 group"
            >
              Learn our full story
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                <path
                  d="M3 8H13M9 4L13 8L9 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
